export function simulateC1BLoad(targetConnections, workers = 8) {
  const maxPerWorker = Math.ceil(targetConnections / workers);
  let totalAllocated = 0;
  let throughputScore = 0;
  const workerStats = [];
  
  for (let i = 0; i < workers; i++) {
    const active = Math.min(maxPerWorker, targetConnections - totalAllocated);
    totalAllocated += active;
    const memoryMbPerConnection = 0.002; 
    const totalMemoryMb = active * memoryMbPerConnection;
    const efficiency = active > 125000000 ? 0.72 : 0.98;
    const handled = Math.floor(active * efficiency);
    throughputScore += handled;
    workerStats.push({
      id: i + 1,
      activeConnections: active,
      memoryMb: Number(totalMemoryMb.toFixed(2)),
      handledPerSec: handled
    });
  }

  const bottleneckDetected = targetConnections > 500000000;
  const thermalThrottle = bottleneckDetected ? "85C (Active Fan)" : "45C (Idle)";

  return {
    targetConnections,
    workers,
    totalAllocated,
    throughputScore,
    bottleneckDetected,
    thermalThrottle,
    workerStats
  };
}
