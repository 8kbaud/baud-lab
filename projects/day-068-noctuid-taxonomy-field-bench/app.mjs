export function createTaxonomyTree() {
  return {
    subclassesMerged: false,
    specimens: [
      { id: 's1', genus: 'Sympistis', species: 'badistria', subfamily: 'Oncocnemidinae', group: 'Macrolepidoptera', genitaliaType: 'Valva uncinate bifurcate', rank: 'Species', notes: 'Classic 1968 monograph plate specimen with robust thoracic scaling.' },
      { id: 's2', genus: 'Sympistis', species: 'funebris', subfamily: 'Oncocnemidinae', group: 'Macrolepidoptera', genitaliaType: 'Saccus elongate acute', rank: 'Species', notes: 'Alpine tundra morph with distinctive dark forewing banding.' },
      { id: 's3', genus: 'Apamea', species: 'remissa', subfamily: 'Noctuinae', group: 'Hadenini', genitaliaType: 'Clasper curved spine', rank: 'Species', notes: 'Widespread woodland flyer noted in early taxonomic keys.' },
      { id: 's4', genus: 'Lacinipolia', species: 'lustralis', subfamily: 'Noctuinae', group: 'Hadenini', genitaliaType: 'Aedeagus cornuti cluster', rank: 'Species', notes: 'Delicate olive-grey scaling requiring slide preparation.' }
    ]
  };
}

export function getSpecimenDetails(state, id) {
  const found = state.specimens.find(function(s) { return s.id === id; });
  if (!found) return state.specimens[0];
  return found;
}

export function mergeSubclasses(state, targetId) {
  const target = state.specimens.find(function(s) { return s.id === targetId; });
  if (!target) return state;
  
  const updated = state.specimens.map(function(s) {
    if (s.subfamily === target.subfamily) {
      return Object.assign({}, s, { group: s.group + ' (Merged Clade)' });
    }
    return s;
  });

  return {
    subclassesMerged: true,
    specimens: updated
  };
}
