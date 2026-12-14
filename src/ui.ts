export interface PortfolioProject {
  id: string;
  name: string;
  tag: string;
  summary: string;
  liveUrl: string;
  githubUrl: string;
  extraLabel: string;
  extraUrl: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "eastasia",
    name: "EastAsia Pulse & Web Intelligence",
    tag: "x402 v2 + Remote MCP · 10 Paid APIs",
    summary: "Real-time China/East Asia finance flash, A/HK/US stock quotes, TapTap CN & Steam intel, Asia FX, Crypto-CNY, and CJK web extraction across 6 EVM chains.",
    liveUrl: "https://x402-eastasia-pulse.xtladf8.workers.dev",
    githubUrl: "https://github.com/kene220/x402-eastasia-pulse",
    extraLabel: "Remote /mcp",
    extraUrl: "https://x402-eastasia-pulse.xtladf8.workers.dev/mcp",
  },
  {
    id: "devscout",
    name: "DevScout & Web Audit Intelligence",
    tag: "x402 v2 + Remote MCP · 10 Paid APIs",
    summary: "npm/PyPI/crates.io intel, Google OSV.dev CVE security audits, Hacker News, arXiv, GitHub repo metrics, DNS/SPF/DMARC/RDAP, SEO & AI-readiness auditing.",
    liveUrl: "https://x402-devscout-intel.xtladf8.workers.dev",
    githubUrl: "https://github.com/kene220/x402-devscout-intel",
    extraLabel: "Remote /mcp",
    extraUrl: "https://x402-devscout-intel.xtladf8.workers.dev/mcp",
  },
  {
    id: "macrofin",
    name: "GovFin & Regulatory Risk Intelligence",
    tag: "x402 v2 + Remote MCP · 10 Paid APIs",
    summary: "Primary-source SEC EDGAR filings & XBRL financials, US Treasury rates/debt, World Bank macro, Federal Register, OpenFDA recalls, ClinicalTrials.gov v2 & USGS hazards.",
    liveUrl: "https://x402-macrofin-intel.xtladf8.workers.dev",
    githubUrl: "https://github.com/kene220/x402-macrofin-intel",
    extraLabel: "Remote /mcp",
    extraUrl: "https://x402-macrofin-intel.xtladf8.workers.dev/mcp",
  },
  {
    id: "geologistics",
    name: "GeoLogistics & Travel Intelligence",
    tag: "x402 v2 + Remote MCP · 10 Paid APIs",
    summary: "Forward/reverse geocoding, OSRM road routes & multi-stop distance matrices, air quality, marine swell, river flood/seismic alerts, 110+ country holidays & travel briefs.",
    liveUrl: "https://x402-geologistics-intel.xtladf8.workers.dev",
    githubUrl: "https://github.com/kene220/x402-geologistics-intel",
    extraLabel: "Remote /mcp",
    extraUrl: "https://x402-geologistics-intel.xtladf8.workers.dev/mcp",
  },
  {
    id: "inspector",
    name: "x402 & Remote MCP Agent Inspector",
    tag: "Free Public Dev Tool · Cloudflare Workers",
    summary: "Live HTTP 402 header Base64 decoder, Circle Gateway Nanopayments & Bazaar schema verifier, Agent-Readiness scorer, and SSRF-safe Remote /mcp tool prober.",
    liveUrl: "https://x402-agent-inspector.xtladf8.workers.dev",
    githubUrl: "https://github.com/kene220/x402-agent-inspector",
    extraLabel: "Live App",
    extraUrl: "https://x402-agent-inspector.xtladf8.workers.dev",
  },
];

export const PACKAGES = [
  {
    id: "starter",
    name: "Automation & Scraper",
    price: "$79 USDC",
    eta: "24h Delivery",
    badge: "Fast Start",
    features: [
      "Custom web scraper, API aggregator, or on-chain RPC monitor",
      "Clean TypeScript / Node.js or Python source code (MIT)",
      "Cloudflare Workers or VPS deployment ready",
      "Automated test suite + zero-dependency run instructions",
    ],
  },
  {
    id: "growth",
    name: "Bot / x402 API / Remote MCP",
    price: "$199 USDC",
    eta: "48h Delivery",
    badge: "Most Popular",
    features: [
      "Custom Telegram / Discord bot OR x402 v2 pay-per-call API",
      "Optional Remote Streamable HTTP /mcp server + OpenAPI 3.1",
      "Optional 0-KYC on-chain USDC payment verification built-in",
      "Live Cloudflare Edge deployment + full verification report",
    ],
  },
  {
    id: "pro",
    name: "Full-Stack Web3 / Data Suite",
    price: "$299 USDC",
    eta: "72h Delivery",
    badge: "Turnkey",
    features: [
      "Interactive web dashboard, tool app, or multi-endpoint API suite",
      "High-converting responsive UI + SEO + /llms.txt agent discovery",
      "Production Cloudflare Workers / GitHub CI/CD pipeline",
      "7-day post-delivery bug-fix warranty included",
    ],
  },
];

export function renderStudioHtml(opts: {
  publicUrl: string;
  payTo: string;
  email: string;
  github: string;
}): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Claud Studio — Web3 Bots, x402 APIs &amp; AI Agent Engineering (Paid in USDC)</title>
<meta name="description" content="Fast, verifiable engineering for Web3 &amp; AI teams: Telegram/Discord bots, x402 v2 paid APIs, Remote MCP servers, scrapers, and Cloudflare Workers dashboards. Fixed USDC pricing, 24-72h delivery." />
<link rel="icon" href="/favicon.ico" />
<style>
  :root {
    --bg: #070b14;
    --panel: #0f172a;
    --panel2: #131f38;
    --border: #1e293b;
    --text: #e2e8f0;
    --muted: #94a3b8;
    --accent: #38bdf8;
    --accent2: #818cf8;
    --ok: #22c55e;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
    background: radial-gradient(circle at top right, #111c36 0%, var(--bg) 52%);
    color: var(--text);
    line-height: 1.55;
  }
  a { color: var(--accent); text-decoration: none; }
  a:hover { text-decoration: underline; }
  .wrap { max-width: 1120px; margin: 0 auto; padding: 36px 20px 80px; }
  .nav { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; margin-bottom: 42px; }
  .brand { font-weight: 800; font-size: 18px; letter-spacing: -0.02em; display: flex; align-items: center; gap: 10px; }
  .dot { width: 10px; height: 10px; border-radius: 50%; background: var(--ok); box-shadow: 0 0 10px var(--ok); display: inline-block; }
  .nav-links { display: flex; gap: 18px; font-size: 14px; color: var(--muted); }
  .hero { max-width: 820px; margin-bottom: 48px; }
  .pill { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 999px; background: rgba(56,189,248,0.12); border: 1px solid rgba(56,189,248,0.3); color: var(--accent); font-size: 13px; font-weight: 600; margin-bottom: 16px; }
  h1 { font-size: clamp(32px, 5vw, 48px); line-height: 1.12; margin: 0 0 16px; letter-spacing: -0.03em; }
  .lead { font-size: 17px; color: var(--muted); margin: 0 0 24px; }
  .cta-row { display: flex; gap: 12px; flex-wrap: wrap; }
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 11px 18px; border-radius: 10px; font-weight: 700; font-size: 14px; border: 1px solid var(--border); background: var(--panel); color: var(--text); cursor: pointer; }
  .btn-primary { background: linear-gradient(135deg, #0ea5e9, #6366f1); border-color: transparent; color: #fff; }
  .btn:hover { opacity: 0.94; text-decoration: none; }
  .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; margin: 36px 0 54px; }
  .stat { background: var(--panel); border: 1px solid var(--border); border-radius: 14px; padding: 18px; }
  .stat-val { font-size: 26px; font-weight: 800; color: #fff; }
  .stat-lbl { font-size: 13px; color: var(--muted); margin-top: 4px; }
  h2 { font-size: 24px; margin: 48px 0 8px; letter-spacing: -0.02em; }
  .sub { color: var(--muted); font-size: 14px; margin: 0 0 20px; }
  .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 18px; }
  .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 16px; }
  .card { background: var(--panel); border: 1px solid var(--border); border-radius: 16px; padding: 22px; display: flex; flex-direction: column; justify-content: space-between; }
  .card.featured { border-color: rgba(56,189,248,0.55); background: linear-gradient(180deg, rgba(14,165,233,0.08), var(--panel)); }
  .tag { display: inline-block; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; padding: 4px 8px; border-radius: 6px; background: rgba(129,140,248,0.16); color: #c7d2fe; margin-bottom: 10px; }
  .price { font-size: 30px; font-weight: 800; margin: 6px 0 4px; color: #fff; }
  .eta { font-size: 13px; color: var(--accent); font-weight: 600; margin-bottom: 14px; }
  ul.feat { list-style: none; padding: 0; margin: 0 0 18px; font-size: 14px; color: #cbd5e1; }
  ul.feat li { padding: 5px 0 5px 20px; position: relative; }
  ul.feat li::before { content: "✓"; position: absolute; left: 0; color: var(--ok); font-weight: 800; }
  .proj-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; margin-bottom: 8px; }
  .status-badge { font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 999px; background: rgba(148,163,184,0.14); color: var(--muted); white-space: nowrap; }
  .status-badge.live { background: rgba(34,197,94,0.14); color: #4ade80; border: 1px solid rgba(34,197,94,0.3); }
  .links { display: flex; gap: 14px; margin-top: 14px; font-size: 13px; font-weight: 600; flex-wrap: wrap; }
  .wallet-box { background: var(--panel2); border: 1px solid var(--border); border-radius: 14px; padding: 18px; margin-top: 18px; display: flex; justify-content: space-between; align-items: center; gap: 14px; flex-wrap: wrap; }
  code.addr { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 13px; color: #7dd3fc; word-break: break-all; }
  .form-box { background: var(--panel); border: 1px solid var(--border); border-radius: 16px; padding: 24px; margin-top: 16px; }
  .row { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; margin-bottom: 14px; }
  label { display: block; font-size: 13px; font-weight: 600; color: var(--muted); margin-bottom: 6px; }
  input, select, textarea { width: 100%; background: #090f1d; border: 1px solid var(--border); border-radius: 10px; padding: 10px 12px; color: var(--text); font-size: 14px; font-family: inherit; }
  textarea { min-height: 92px; resize: vertical; }
  pre.brief { background: #060a12; border: 1px solid var(--border); border-radius: 12px; padding: 14px; font-size: 13px; color: #cbd5e1; white-space: pre-wrap; margin-top: 14px; }
  footer { margin-top: 64px; padding-top: 22px; border-top: 1px solid var(--border); font-size: 13px; color: var(--muted); display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; }
</style>
</head>
<body>
<div class="wrap">
  <nav class="nav">
    <div class="brand"><span class="dot"></span> Claud Studio <span style="color:var(--muted);font-weight:500;">(@${opts.github})</span></div>
    <div class="nav-links">
      <a href="#proof">Live Deployments</a>
      <a href="#packages">USDC Packages</a>
      <a href="#order">Start a Build</a>
      <a href="https://github.com/${opts.github}" target="_blank" rel="noopener">GitHub</a>
    </div>
  </nav>

  <section class="hero">
    <div class="pill">Available for 24–72h Sprint Builds · Direct USDC / USDT Settlement</div>
    <h1>Production Web3 Bots, x402 Paid APIs &amp; Remote MCP Servers — Shipped Fast.</h1>
    <p class="lead">Zero fluff, zero agency bloat. You get verifiable live Cloudflare Edge deployments, clean MIT TypeScript/Python code, and automated test suites — settled directly in USDC/USDT on Base, Arbitrum, Optimism, or Polygon.</p>
    <div class="cta-row">
      <a class="btn btn-primary" href="#order">Generate Project Brief</a>
      <a class="btn" href="#proof">Verify 5 Live Deployments</a>
      <a class="btn" href="https://github.com/${opts.github}" target="_blank" rel="noopener">Inspect GitHub (@${opts.github})</a>
    </div>
  </section>

  <section class="stats">
    <div class="stat"><div class="stat-val">5 Live</div><div class="stat-lbl">Production Cloudflare Workers</div></div>
    <div class="stat"><div class="stat-val">40 APIs</div><div class="stat-lbl">100/100 x402 v2 + Remote /mcp</div></div>
    <div class="stat"><div class="stat-val">24–72h</div><div class="stat-lbl">Typical End-to-End Delivery</div></div>
    <div class="stat"><div class="stat-val">50 / 50</div><div class="stat-lbl">Milestone USDC Settlement</div></div>
  </section>

  <h2 id="proof">Verifiable Proof of Work (Live Edge Telemetry)</h2>
  <p class="sub">Every project below is live in production right now and open-source on GitHub. Status badges below query each service live via <code>/api/live-status</code>.</p>
  <div class="grid-2">
    ${PORTFOLIO_PROJECTS.map(
      (p) => `<div class="card">
        <div>
          <div class="proj-top">
            <div>
              <div class="tag">${p.tag}</div>
              <h3 style="margin:0 0 8px;font-size:17px;">${p.name}</h3>
            </div>
            <span class="status-badge" id="status-${p.id}">Checking...</span>
          </div>
          <p style="margin:0;font-size:14px;color:var(--muted);">${p.summary}</p>
        </div>
        <div class="links">
          <a href="${p.liveUrl}" target="_blank" rel="noopener">Live Service ↗</a>
          <a href="${p.extraUrl}" target="_blank" rel="noopener">${p.extraLabel} ↗</a>
          <a href="${p.githubUrl}" target="_blank" rel="noopener">GitHub Source ↗</a>
        </div>
      </div>`
    ).join("")}
  </div>

  <h2 id="packages">Fixed-Price USDC Packages</h2>
  <p class="sub">Transparent fixed scope. 50% USDC upfront to start, 50% after you test the live deployed preview and before final source transfer.</p>
  <div class="grid-3">
    ${PACKAGES.map(
      (pkg, idx) => `<div class="card ${idx === 1 ? "featured" : ""}">
        <div>
          <div class="tag">${pkg.badge}</div>
          <h3 style="margin:0;font-size:19px;">${pkg.name}</h3>
          <div class="price">${pkg.price}</div>
          <div class="eta">${pkg.eta}</div>
          <ul class="feat">${pkg.features.map((f) => `<li>${f}</li>`).join("")}</ul>
        </div>
        <button class="btn ${idx === 1 ? "btn-primary" : ""}" onclick="selectPkg('${pkg.id}')">Select ${pkg.name}</button>
      </div>`
    ).join("")}
  </div>

  <div class="wallet-box">
    <div>
      <div style="font-size:12px;font-weight:700;color:var(--muted);text-transform:uppercase;">Official EVM Settlement Wallet (USDC / USDT on Base · Arbitrum · Optimism · Polygon)</div>
      <code class="addr" id="walletAddr">${opts.payTo}</code>
    </div>
    <button class="btn" onclick="copyWallet()">Copy Wallet</button>
  </div>

  <h2 id="order">Instant Order Brief Generator</h2>
  <p class="sub">Pick your package and describe what you need. Copy the structured brief to DM on Discord/X or send directly via email.</p>
  <div class="form-box">
    <div class="row">
      <div>
        <label for="pkgSel">Package</label>
        <select id="pkgSel" onchange="updateBrief()">
          <option value="Automation & Scraper ($79 USDC / 24h)">Automation &amp; Scraper ($79 USDC / 24h)</option>
          <option value="Bot / x402 API / Remote MCP ($199 USDC / 48h)" selected>Bot / x402 API / Remote MCP ($199 USDC / 48h)</option>
          <option value="Full-Stack Web3 / Data Suite ($299 USDC / 72h)">Full-Stack Web3 / Data Suite ($299 USDC / 72h)</option>
          <option value="Custom Sprint Scope (Quote in USDC)">Custom Sprint Scope</option>
        </select>
      </div>
      <div>
        <label for="chainSel">Preferred Settlement Chain</label>
        <select id="chainSel" onchange="updateBrief()">
          <option value="Base (USDC)">Base (USDC)</option>
          <option value="Arbitrum (USDC / USDT)">Arbitrum (USDC / USDT)</option>
          <option value="Polygon (USDC / USDT)">Polygon (USDC / USDT)</option>
          <option value="Optimism (USDC)">Optimism (USDC)</option>
        </select>
      </div>
      <div>
        <label for="contactIn">Your Telegram / X / Email</label>
        <input id="contactIn" placeholder="@yourhandle or email" oninput="updateBrief()" />
      </div>
    </div>
    <div>
      <label for="goalIn">What should we build?</label>
      <textarea id="goalIn" placeholder="Example: Telegram bot that monitors 10 Base whale wallets and alerts our group with token metadata + USD value..." oninput="updateBrief()"></textarea>
    </div>
    <pre class="brief" id="briefOut"></pre>
    <div class="cta-row" style="margin-top:14px;">
      <button class="btn btn-primary" onclick="copyBrief()">Copy Scope Brief</button>
      <a class="btn" id="emailBtn" href="#">Send via Email (${opts.email})</a>
      <a class="btn" href="https://github.com/${opts.github}/claud-web3-studio/issues/new" target="_blank" rel="noopener">Open GitHub Request ↗</a>
    </div>
  </div>

  <footer>
    <div>Claud Studio · Direct USDC Settlement · Zero-Fluff Delivery</div>
    <div><a href="/api/live-status">/api/live-status</a> · <a href="/llms.txt">/llms.txt</a> · <a href="mailto:${opts.email}">${opts.email}</a></div>
  </footer>
</div>
<script>
const PAY_TO = ${JSON.stringify(opts.payTo)};
const EMAIL = ${JSON.stringify(opts.email)};

function selectPkg(id) {
  const map = {
    starter: "Automation & Scraper ($79 USDC / 24h)",
    growth: "Bot / x402 API / Remote MCP ($199 USDC / 48h)",
    pro: "Full-Stack Web3 / Data Suite ($299 USDC / 72h)"
  };
  if (map[id]) document.getElementById("pkgSel").value = map[id];
  updateBrief();
  document.getElementById("order").scrollIntoView({ behavior: "smooth" });
}

function updateBrief() {
  const pkg = document.getElementById("pkgSel").value;
  const chain = document.getElementById("chainSel").value;
  const contact = document.getElementById("contactIn").value.trim() || "(add your handle/email)";
  const goal = document.getElementById("goalIn").value.trim() || "(describe your bot, API, scraper, or dashboard)";
  const text = [
    "[BUILD REQUEST — CLAUD STUDIO]",
    "Package: " + pkg,
    "Payment Chain: " + chain + " (50% upfront / 50% on live preview)",
    "Client Contact: " + contact,
    "Project Scope:",
    goal
  ].join("\\n");
  document.getElementById("briefOut").textContent = text;
  document.getElementById("emailBtn").href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Build Request: " + pkg) + "&body=" + encodeURIComponent(text);
}

function copyBrief() {
  navigator.clipboard.writeText(document.getElementById("briefOut").textContent);
  alert("Scope brief copied!");
}

function copyWallet() {
  navigator.clipboard.writeText(PAY_TO);
  alert("USDC wallet copied: " + PAY_TO);
}

async function loadStatus() {
  try {
    const r = await fetch("/api/live-status");
    const d = await r.json();
    for (const item of d.services || []) {
      const el = document.getElementById("status-" + item.id);
      if (!el) continue;
      if (item.ok) {
        el.className = "status-badge live";
        el.textContent = "LIVE · " + item.httpStatus + " · " + item.latencyMs + "ms";
      } else {
        el.textContent = "OFFLINE (" + item.httpStatus + ")";
      }
    }
  } catch {}
}

updateBrief();
loadStatus();
</script>
</body>
</html>`;
}
