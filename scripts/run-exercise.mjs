import { spawn } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const raw = process.argv[2];
const script = process.argv[3] ?? 'dev';

if (raw == null || raw === '') {
  console.error('Usage: pnpm exercise <NN> [script]');
  console.error('Example: pnpm exercise 01');
  console.error('         pnpm exercise 1 build');
  process.exit(1);
}

if (!/^\d{1,2}$/.test(raw)) {
  console.error(`Invalid exercise number: ${raw}`);
  process.exit(1);
}

const nn = raw.padStart(2, '0');
const exercisesDir = join(root, 'packages/tech-interview/exercises');
const match = readdirSync(exercisesDir).find((name) =>
  name.startsWith(`${nn}-`),
);

if (!match) {
  console.error(`No exercise found for ${nn}`);
  process.exit(1);
}

const filter = `prep-${match}`;
console.log(`Running ${filter} → ${script}`);

const child = spawn('pnpm', ['--filter', filter, script], {
  cwd: root,
  stdio: 'inherit',
});

child.on('exit', (code, signal) => {
  if (signal)
    process.exit(1);
  process.exit(code ?? 1);
});
