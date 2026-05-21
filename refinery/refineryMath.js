// refinery/refineryMath.js

// Convert cSCU → SCU
export function convertCSCUtoSCU(value) {
  const num = parseFloat(value);
  if (isNaN(num)) return null;
  return num / 100;
}

// Returns the refined output in SCU
export function getFinalYield(job) {
  const y = parseFloat(job.yield);
  return isNaN(y) ? null : y;
}

// Returns the raw input in SCU
export function getInputAmount(job) {
  const a = parseFloat(job.amount);
  return isNaN(a) ? null : a;
}

// Estimate finish timestamp based on hours
export function estimateFinishTimestamp(job) {
  const hours = parseFloat(job.time);
  if (isNaN(hours)) return null;

  return job.createdAt + hours * 3600 * 1000;
}

// Calculate efficiency (yield / input)
export function calculateEfficiency(job) {
  const input = getInputAmount(job);
  const output = getFinalYield(job);

  if (!input || !output) return null;

  return output / input; // e.g. 0.8 = 80% efficiency
}
