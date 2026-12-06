// Writes one side-picking line on who earns more by 2027 to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "Humans still earn more by 2027: agents can ship the work overnight, but payroll, equity, and the prize wallet still need a person who can cash the check.");
