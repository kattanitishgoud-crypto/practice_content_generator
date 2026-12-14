// Calls Claude through the local Claude Code CLI in headless mode (`claude -p`).
// Uses the signed-in Claude Code account: no API key, no Anthropic SDK.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export const WRITER_MODEL = process.env.MODEL_WRITER || 'sonnet';
export const CRITIC_MODEL = process.env.MODEL_CRITIC || 'sonnet';
const CLAUDE_BIN = process.env.CLAUDE_BIN || 'claude';
const TIMEOUT_MS = 15 * 60 * 1000;

// An empty working folder, so no project CLAUDE.md, memory or settings leak in.
const WORKDIR = fs.mkdtempSync(path.join(os.tmpdir(), 'mcqgen-'));

/**
 * One structured call. The material goes first in the prompt (stable prefix,
 * so Claude Code's prompt cache reuses it across calls in a run).
 * Resolves to { data, usage }.
 */
export function callJSON({ model, system, material, user, schema, effort = 'high' }) {
  const args = [
    '-p',
    '--output-format', 'json',
    '--model', model,
    '--effort', effort,
    '--system-prompt', system,
    '--json-schema', JSON.stringify(schema),
    '--tools', '',
    '--no-session-persistence',
    '--strict-mcp-config',
    '--setting-sources', '',
    '--disable-slash-commands',
  ];
  const prompt = (material ? `<material>\n${material}\n</material>\n\n` : '') + user;

  return new Promise((resolve, reject) => {
    const child = spawn(CLAUDE_BIN, args, { cwd: WORKDIR, windowsHide: true });
    let out = '', err = '';
    const timer = setTimeout(() => { child.kill(); reject(Object.assign(new Error('Claude Code took too long (15 min). Retry this step.'), { status: 504 })); }, TIMEOUT_MS);
    child.stdout.on('data', (d) => (out += d));
    child.stderr.on('data', (d) => (err += d));
    child.on('error', (e) => { clearTimeout(timer); reject(Object.assign(new Error(`Could not start Claude Code (${e.message}). Is \`claude\` on PATH and signed in?`), { status: 500 })); });
    child.on('close', (code) => {
      clearTimeout(timer);
      let j;
      try { j = JSON.parse(out); } catch {
        return reject(Object.assign(new Error(`Claude Code returned no JSON (exit ${code}). ${err.trim().split('\n').slice(-2).join(' ')}`), { status: 502 }));
      }
      if (j.is_error || j.subtype !== 'success') {
        const msg = String(j.result || j.api_error_status || j.subtype || 'unknown error');
        return reject(Object.assign(new Error(`Claude Code error: ${msg.slice(0, 300)}`), { status: /limit|usage/i.test(msg) ? 429 : 502 }));
      }
      const data = j.structured_output ?? (() => { try { return JSON.parse(j.result); } catch { return null; } })();
      if (!data) return reject(Object.assign(new Error('Claude Code returned no structured output. Retry this step.'), { status: 502 }));
      const u = j.usage || {};
      resolve({
        data,
        usage: {
          model: Object.keys(j.modelUsage || {})[0] || model,
          input: u.input_tokens || 0,
          cache_read: u.cache_read_input_tokens || 0,
          cache_write: u.cache_creation_input_tokens || 0,
          output: u.output_tokens || 0,
          cost_usd: j.total_cost_usd || 0,
          seconds: Math.round((j.duration_ms || 0) / 1000),
        },
      });
    });
    child.stdin.end(prompt);
  });
}
