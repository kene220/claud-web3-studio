import app from "../src/index.ts";

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERTION FAILED: ${msg}`);
}

const ENV = {
  PUBLIC_URL: "https://claud-web3-studio.xtladf8.workers.dev",
  PAY_TO_ADDRESS: "0xEb3fd321635A09e9e86269598edffA4e66997bEc",
  CONTACT_EMAIL: "xtladf8@gmail.com",
  GITHUB_HANDLE: "kene220",
};

for (const path of ["/", "/health", "/favicon.ico", "/robots.txt", "/sitemap.xml", "/llms.txt"]) {
  const r = await app.fetch(new Request(`https://claud-web3-studio.xtladf8.workers.dev${path}`), ENV);
  assert(r.status === 200, `GET ${path} expected 200, got ${r.status}`);
  console.log(`PASS GET ${path} -> 200`);
}

const sr = await app.fetch(new Request("https://claud-web3-studio.xtladf8.workers.dev/api/live-status"), ENV);
assert(sr.status === 200, `GET /api/live-status expected 200, got ${sr.status}`);
const sd = await sr.json();
assert(sd.ok === true && sd.onlineCount === 5 && sd.totalCount === 5, `Unexpected live-status: ${JSON.stringify(sd)}`);
console.log(`PASS /api/live-status -> ${sd.onlineCount}/${sd.totalCount} live services verified`);

console.log("\nALL CLAUD WEB3 STUDIO CHECKS PASSED!");
