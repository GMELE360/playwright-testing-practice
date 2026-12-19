import fs from 'fs';
import path from 'path';

export async function createEvidenceDirectory(testName) {
  const evidenceDir = path.join('screenshots', testName);
  if (!fs.existsSync(evidenceDir)) {
    fs.mkdirSync(evidenceDir, { recursive: true });
  }
  await fs.promises.mkdir(evidenceDir, { recursive: true });
  return evidenceDir;
}