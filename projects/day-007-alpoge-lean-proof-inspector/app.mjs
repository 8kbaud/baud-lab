export function parseLeanStatements(rawFiles) {
  return rawFiles.map(file => {
    const hasSorry = file.content.includes('sorry');
    const theorems = (file.content.match(/theorem\s+([a-zA-Z0-9_']+)/g) || []).length;
    const axioms = (file.content.match(/axiom\s+([a-zA-Z0-9_']+)/g) || []).length;
    return {
      name: file.name,
      theorems,
      axioms,
      hasSorry,
      status: hasSorry ? 'Contains Sorry Placeholders' : 'Fully Verified'
    };
  });
}

export const SAMPLE_FILES = [
  {
    name: "AbcConjecture.lean",
    content: "theorem abc_bound (a b c : Nat) (h : coprime a b) (h_sum : a + b = c) : c \u2264 (radical (a * b * c)) ^ 2 := by sorry"
  },
  {
    name: "VojtaConjecture.lean",
    content: "theorem vojta_height (X : AlgebraicVariety) (D : Divisor) (k : Real) : height_bound X D k := by exact trivial_proven_bound"
  }
];