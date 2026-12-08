import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const sentence = 'Before declaring a bug fixed, show a test that fails for that bug on the old code and passes unchanged on the fix, then rerun related tests and report anything you could not verify.';
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, 'entry.txt'), sentence, 'utf8');
