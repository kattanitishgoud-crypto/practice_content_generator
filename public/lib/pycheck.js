// Runs a code question's Python in the browser (Pyodide) and compares the
// printed output with the question's expected_output.

const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.27.2/full/';
let pyPromise = null;

function loadPy() {
  if (!pyPromise) {
    pyPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = PYODIDE + 'pyodide.js';
      s.onload = () => window.loadPyodide({ indexURL: PYODIDE }).then(resolve, reject);
      s.onerror = () => reject(new Error('Could not load Pyodide'));
      document.head.appendChild(s);
    });
  }
  return pyPromise;
}

const STDLIB_OK = /^(re|os|sys|json|math|random|string|collections|itertools|functools|datetime|pathlib|typing|dataclasses|textwrap|statistics|hashlib|uuid|csv|io|time|enum|copy|heapq|bisect|operator|abc|unicodedata|html|difflib|fractions|decimal)$/;

/** → {status: 'pass'|'fail'|'skipped'|'error', got, reason} */
export async function checkCode(q) {
  if (q.format !== 'code' || !q.code) return { status: 'skipped', reason: 'not a code question' };
  if (!q.expected_output || !q.expected_output.trim()) return { status: 'skipped', reason: 'stem does not ask for printed output' };
  const mods = [...q.code.matchAll(/^\s*(?:from\s+([\w.]+)\s+import|import\s+([\w.]+))/gm)].map((m) => (m[1] || m[2]).split('.')[0]);
  const foreign = mods.filter((m) => !STDLIB_OK.test(m));
  if (foreign.length) return { status: 'skipped', reason: `uses ${[...new Set(foreign)].join(', ')} (not run in browser)` };
  try {
    const py = await loadPy();
    const out = [];
    py.setStdout({ batched: (s) => out.push(s) });
    py.setStderr({ batched: (s) => out.push(s) });
    await py.runPythonAsync(q.code);
    const got = out.join('\n').trim();
    const want = q.expected_output.trim();
    const same = got.replace(/\s+/g, ' ') === want.replace(/\s+/g, ' ');
    return same ? { status: 'pass', got } : { status: 'fail', got, reason: 'printed output differs from expected_output' };
  } catch (e) {
    return { status: 'error', got: String(e.message || e).split('\n').slice(-3).join('\n'), reason: 'the code raised an error' };
  }
}
