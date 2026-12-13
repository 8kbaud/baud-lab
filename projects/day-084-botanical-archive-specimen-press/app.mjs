export function createSpecimen(type, x, y) { return { type: type, x: x, y: y, rotation: Math.random() * Math.PI * 2, scale: 0.8 + Math.random() * 0.4, pressed: false, opacity: 0.85 }; }

export function updatePressState(specimens, pressureLevel) { return specimens.map(function(s) { var ns = Object.assign({}, s); if (pressureLevel > 0) { ns.pressed = true; ns.scale = ns.scale * (1 - 0.02 * pressureLevel); } return ns; }); }

export function calculateHerbariumStats(specimens) { var count = specimens.length; var pressedCount = specimens.filter(function(s) { return s.pressed; }).length; return { total: count, pressed: pressedCount, density: count > 0 ? (pressedCount / count) : 0 }; }