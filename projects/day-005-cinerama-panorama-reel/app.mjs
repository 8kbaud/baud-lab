export function getPanoramaData() {
  return [
    {
      name: 'Himalayan Sanctuary',
      skyColor: '#0f172a',
      mountainColor: '#1e293b',
      accentColor: '#f59e0b'
    },
    {
      name: 'Alpine Horizon',
      skyColor: '#020617',
      mountainColor: '#334155',
      accentColor: '#38bdf8'
    },
    {
      name: 'Desert Cinerama',
      skyColor: '#18181b',
      mountainColor: '#3f3f46',
      accentColor: '#fb923c'
    }
  ];
}

export function validateConfig(config) {
  if (!config || typeof config !== 'object') return false;
  return typeof config.title === 'string' && config.year === 1957;
}
