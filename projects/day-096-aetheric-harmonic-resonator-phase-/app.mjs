export function calculateResonanceDrift(baseFreq, currentPhase, modulationIndex = 0.05) { const phaseDelta = Math.sin(currentPhase) * modulationIndex; const effectiveFreq = baseFreq + phaseDelta * 100; return { phaseDelta, effectiveFreq }; }

export function resolvePhaseLockIdempotency(signalId, lockedCache) { if (lockedCache.has(signalId)) { return { status: 'LOCKED_DUPLICATE_P2002', handled: true, code: 'P2002' }; } lockedCache.add(signalId); return { status: 'SUCCESS_LOCK', handled: true, code: null }; }

export function updateHarmonicParticles(particles, width, height) { return particles.map(p => { p.x += p.vx; p.y += p.vy; p.vx *= 0.98; p.vy *= 0.98; p.life -= p.decay; return p; }).filter(p => p.life > 0 && p.x >= 0 && p.x <= width && p.y >= 0 && p.y <= height); }