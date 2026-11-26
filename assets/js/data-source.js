const snapshots = new Set(["net", "ring", "agent", "config", "holders", "pairs"]);

export function siteAPI(path, options) {
  if (document.documentElement.dataset.apiMode === "live") {
    return fetch(path, options);
  }

  const endpoint = path.slice("/api/".length);
  if (snapshots.has(endpoint)) {
    return fetch(new URL("../data/" + endpoint + ".json", import.meta.url), options);
  }

  throw new Error("This lookup requires live data. Start the local server with --live.");
}
