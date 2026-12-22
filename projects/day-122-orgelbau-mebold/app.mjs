// Day 122 utility for Orgelbau Mebold
export function summarizeStudy(label) {
  return {
    day: 122,
    topic: "Orgelbau Mebold",
    subject: String(label || "Orgelbau Mebold"),
    ok: true,
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(JSON.stringify(summarizeStudy("Sergio Marchionne")));
}
