// Every rule of every source rulebook must survive in the merged rulebook.
import { RULES, SOURCE_RULE_IDS } from '../shared/rulebook.js';
const have = new Set(RULES.flatMap(([, , from]) => from));
let missing = [];
for (const [src, ids] of Object.entries(SOURCE_RULE_IDS)) for (const id of ids) if (!have.has(`${src}:${id}`)) missing.push(`${src}:${id}`);
const counts = Object.fromEntries(Object.entries(SOURCE_RULE_IDS).map(([s, ids]) => [s, ids.length]));
console.log(`Merged rulebook: ${RULES.length} rules covering`, counts);
console.log(missing.length ? `MISSING: ${missing.join(', ')}` : 'RULE COVERAGE OK: no source rule lost');
process.exit(missing.length ? 1 : 0);
