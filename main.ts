import * as fs from 'fs';
import * as path from 'path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || 'out';
fs.mkdirSync(outDir, { recursive: true });

const text = "$46915: Sustained institutional buying above the $46,500 weekly support level drives price toward the psychological $47,000 threshold.";
fs.writeFileSync(path.join(outDir, 'entry.txt'), text + '\n', 'utf8');
console.log(text);
