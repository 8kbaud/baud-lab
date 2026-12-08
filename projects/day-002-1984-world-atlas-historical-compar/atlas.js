export const atlasData = {
  edition: "1984 National Geographic World Atlas",
  publisher: "National Geographic Society",
  condition: "Heavy bound paper, well-preserved",
  regions: [
    { id: "ussr", name: "USSR", status: "Historical" },
    { id: "germany_east", name: "East Germany", status: "Historical" },
    { id: "yugoslavia", name: "Yugoslavia", status: "Historical" }
  ],
  getRegion: function(id) {
    return this.regions.find(r => r.id === id);
  }
};
