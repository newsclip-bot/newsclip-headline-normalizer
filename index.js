const https = require("https");

function fetchText(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = "";
      res.on("data", (c) => (data += c));
      res.on("end", () => resolve({ status: res.statusCode, body: data }));
    }).on("error", reject);
  });
}

function countWords(text, words) {
  const lower = (text || "").toLowerCase();
  const counts = {};
  for (const w of words) {
    const re = new RegExp("\\b" + w.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&") + "\\b", "g");
    const m = lower.match(re);
    counts[w] = m ? m.length : 0;
  }
  return counts;
}

async function main() {
  const url = process.argv[2] || "https://newsclip.com/entertainment/";
  const res = await fetchText(url);
  const body = res.body || "";

  const keywords = ["ai", "market", "sports", "editorial", "business", "update"];
  const counts = countWords(body, keywords);

  console.log(JSON.stringify({
    url,
    status: res.status,
    counts
  }, null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
