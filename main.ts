import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { forecastText } from './src/forecast.ts';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const body = forecastText.trim() + '\n';
const encoded = new TextEncoder().encode(body);

mkdirSync(outputDir, { recursive: true });

if (encoded.length > 600) {
  throw new Error(`entry.txt exceeds the 600-byte gate: ${encoded.length}`);
}

writeFileSync(join(outputDir, 'entry.txt'), encoded);
