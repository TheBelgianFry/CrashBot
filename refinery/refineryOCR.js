// refinery/refineryParser.js
import { convertCSCUtoSCU } from './refineryMath.js';

// Extracts refinery order rows from OCR text
export function parseRefineryOrderText(text) {
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const jobs = [];

  // Regex to match: Material  QTY  Yield
  const rowRegex = /^([A-Za-z]+)\s+(\d+)\s+(\d+|--)$/;

  for (const line of lines) {
    const match = line.match(rowRegex);
    if (!match) continue;

    const material = match[1];
    const qtyRaw = match[2];
    const yieldRaw = match[3];

    // Skip materials not being refined
    if (yieldRaw === '--') continue;

    const qtySCU = convertCSCUtoSCU(qtyRaw);
    const yieldSCU = convertCSCUtoSCU(yieldRaw);

    if (qtySCU === null || yieldSCU === null) continue;

    jobs.push({
      ore: material,
      amount: qtySCU,
      yield: yieldSCU
    });
  }

  return jobs;
}
