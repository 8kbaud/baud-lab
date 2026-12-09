export function analyzeIncident(incident) {
  if (!incident || typeof incident !== 'object') {
    throw new Error('Invalid incident object');
  }
  const severityLevels = { CRITICAL: 4, HIGH: 3, MEDIUM: 2, LOW: 1 };
  const sev = severityLevels[incident.severity] || 1;
  const score = sev * 25;
  let status = 'CONTAINED';
  if (score >= 75) {
    status = 'ACTIVE_THREAT';
  } else if (score >= 50) {
    status = 'MONITORING';
  }
  return {
    id: incident.id || 'INC-0000',
    system: incident.system || 'CI-PIPELINE-UNKNOWN',
    score,
    status,
    verifiedAt: new Date().toISOString()
  };
}

export function generateAuditReport(incidents) {
  if (!Array.isArray(incidents)) {
    throw new Error('Incidents must be an array');
  }
  return incidents.map(analyzeIncident);
}