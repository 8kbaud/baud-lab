export const database = [
  {
    id: 1,
    title: "Samoan Civil War Naval Logs",
    category: "Historical Record",
    snippet: "Primary naval logs detailing Pacific deployment and coastal engagements."
  },
  {
    id: 2,
    title: "Archival Citation Cross-Reference",
    category: "Verification",
    snippet: "Validating historical medal citations against primary source documents to prevent geographic errors."
  },
  {
    id: 3,
    title: "Oakland Tribune Publishing Index",
    category: "Civilian Career",
    snippet: "Documenting post-military contributions and publishing milestones."
  },
  {
    id: 4,
    title: "Lean Repository Proof Audit",
    category: "Mathematical Logic",
    snippet: "Inspecting repository code directly for placeholder errors instead of trusting unverified social media claims."
  }
];

export function searchArchives(query) {
  if (!query || typeof query !== 'string') return [];
  const term = query.toLowerCase().trim();
  if (!term) return [];
  return database.filter(item => 
    item.title.toLowerCase().includes(term) || 
    item.snippet.toLowerCase().includes(term) ||
    item.category.toLowerCase().includes(term)
  );
}
