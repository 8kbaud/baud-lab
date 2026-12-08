export class SeaTurtleBellSystem {
  constructor(stationName = "Cape Wynd") {
    this.stationName = stationName;
    this.strikes = 0;
    this.logBook = [];
  }

  ringBell(bellType = "Single Watch Strike") {
    this.strikes++;
    const entry = {
      id: this.strikes,
      type: bellType,
      timestamp: new Date().toISOString(),
      station: this.stationName
    };
    this.logBook.push(entry);
    return entry;
  }

  getLogSummary() {
    return {
      station: this.stationName,
      totalStrikes: this.strikes,
      recentLogs: this.logBook.slice(-5)
    };
  }
}
