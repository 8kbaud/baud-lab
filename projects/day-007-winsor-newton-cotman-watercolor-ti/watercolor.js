export const COTMAN_PALETTE = [
  { id: 1, name: "Winsor Lemon", hex: "#FFF44F", transparency: "Transparent", lightfastness: "I", staining: "Low" },
  { id: 2, name: "Cadmium Yellow Hue", hex: "#FF9900", transparency: "Semi-Transparent", lightfastness: "I", staining: "Medium" },
  { id: 3, name: "Cadmium Red Pale Hue", hex: "#E32636", transparency: "Opaque", lightfastness: "I", staining: "Medium" },
  { id: 4, name: "Alizarin Crimson Hue", hex: "#E32636", transparency: "Transparent", lightfastness: "III", staining: "High" },
  { id: 5, name: "Ultramarine", hex: "#3F00FF", transparency: "Transparent", lightfastness: "I", staining: "Low" },
  { id: 6, name: "Prussian Blue", hex: "#003153", transparency: "Semi-Transparent", lightfastness: "II", staining: "High" },
  { id: 7, name: "Viridian Hue", hex: "#008080", transparency: "Transparent", lightfastness: "I", staining: "Medium" },
  { id: 8, name: "Sap Green", hex: "#507D2A", transparency: "Transparent", lightfastness: "II", staining: "Low" },
  { id: 9, name: "Yellow Ochre", hex: "#CC7722", transparency: "Opaque", lightfastness: "I", staining: "Low" },
  { id: 10, name: "Burnt Sienna", hex: "#E97451", transparency: "Transparent", lightfastness: "I", staining: "Medium" },
  { id: 11, name: "Ivory Black", hex: "#232b2b", transparency: "Semi-Transparent", lightfastness: "I", staining: "High" },
  { id: 12, name: "Chinese White", hex: "#FFFFF0", transparency: "Opaque", lightfastness: "I", staining: "Low" }
];

export function blendPigments(p1, p2, waterRatio = 0.5) {
  const c1 = parseInt(p1.replace('#', ''), 16);
  const c2 = parseInt(p2.replace('#', ''), 16);
  
  const r1 = (c1 >> 16) & 255;
  const g1 = (c1 >> 8) & 255;
  const b1 = c1 & 255;
  
  const r2 = (c2 >> 16) & 255;
  const g2 = (c2 >> 8) & 255;
  const b2 = c2 & 255;
  
  const r = Math.round(r1 * (1 - waterRatio) + r2 * waterRatio);
  const g = Math.round(g1 * (1 - waterRatio) + g2 * waterRatio);
  const b = Math.round(b1 * (1 - waterRatio) + b2 * waterRatio);
  
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}
