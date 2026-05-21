// pu/puStore.js

let lastPUStatus = null;
let puAlertsEnabled = true;

export async function loadPUState(db) {
  const savedStatus = await db.get('PU_LAST_STATUS');
  const savedAlerts = await db.get('PU_ALERTS_ENABLED');

  if (savedStatus !== undefined) lastPUStatus = savedStatus;
  if (savedAlerts !== undefined) puAlertsEnabled = savedAlerts;
}

export function getLastPUStatus() {
  return lastPUStatus;
}

export async function setLastPUStatus(status, db) {
  lastPUStatus = status;
  await db.set('PU_LAST_STATUS', status);
}

export function getAlertsEnabled() {
  return puAlertsEnabled;
}

export async function setAlertsEnabled(value, db) {
  puAlertsEnabled = value;
  await db.set('PU_ALERTS_ENABLED', value);
}
