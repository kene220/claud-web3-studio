import { Hono } from "hono";
import { cors } from "hono/cors";
import { PACKAGES, PORTFOLIO_PROJECTS, renderStudioHtml } from "./ui.ts";

interface FetcherLike {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
}

interface Bindings {
  PUBLIC_URL?: string;
  PAY_TO_ADDRESS?: string;
  CONTACT_EMAIL?: string;
  GITHUB_HANDLE?: string;
  SVC_EASTASIA?: FetcherLike;
  SVC_DEVSCOUT?: FetcherLike;
  SVC_MACROFIN?: FetcherLike;
  SVC_GEOLOGISTICS?: FetcherLike;
  SVC_INSPECTOR?: FetcherLike;
}

const app = new Hono<{ Bindings: Bindings }>();
app.use("*", cors({ origin: "*", allowMethods: ["GET", "OPTIONS"] }));

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0ea5e9"/><stop offset="100%" stop-color="#6366f1"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#g)"/><text x="32" y="42" text-anchor="middle" fill="#fff" font-family="system-ui,sans-serif" font-weight="800" font-size="26">CS</text></svg>`;

function getBinding(env: Bindings | undefined, id: string): FetcherLike | null {
  if (!env) return null;
  switch (id) {
    case "eastasia":
      return env.SVC_EASTASIA ?? null;
    case "devscout":
      return env.SVC_DEVSCOUT ?? null;
    case "macrofin":
      return env.SVC_MACROFIN ?? null;
    case "geologistics":
      return env.SVC_GEOLOGISTICS ?? null;
    case "inspector":
      return env.SVC_INSPECTOR ?? null;
    default:
      return null;
  }
}

async function probeService(env: Bindings | undefined, id: string, baseUrl: string) {
  const started = Date.now();
  const target = `${baseUrl}/health`;
  try {
    const binding = getBinding(env, id);
    const r = binding
      ? await binding.fetch(new Request(target, { method: "GET" }))
      : await fetch(target, { method: "GET", signal: AbortSignal.timeout(5000) });
    return { id, url: baseUrl, ok: r.ok, httpStatus: r.status, latencyMs: Date.now() - started };
  } catch {
    return { id, url: baseUrl, ok: false, httpStatus: 0, latencyMs: Date.now() - started };
  }
}

app.get("/favicon.ico", (c) => c.body(FAVICON_SVG, 200, { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" }));
app.get("/health", (c) => c.json({ status: "ok", app: "claud-web3-studio", timestamp: new Date().toISOString() }));

app.get("/robots.txt", (c) => {
  const base = (c.env?.PUBLIC_URL || new URL(c.req.url).origin).replace(/\/+$/, "");
  return c.text(`User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
});

app.get("/sitemap.xml", (c) => {
  const base = (c.env?.PUBLIC_URL || new URL(c.req.url).origin).replace(/\/+$/, "");
  return c.body(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${base}/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url></urlset>`,
    200,
    { "Content-Type": "application/xml; charset=utf-8" }
  );
});

app.get("/llms.txt", (c) => {
  const base = (c.env?.PUBLIC_URL || new URL(c.req.url).origin).replace(/\/+$/, "");
  const payTo = c.env?.PAY_TO_ADDRESS || "0xEb3fd321635A09e9e86269598edffA4e66997bEc";
  const email = c.env?.CONTACT_EMAIL || "xtladf8@gmail.com";
  const lines = [
    "# Claud Web3 & AI Agent Engineering Studio",
    "",
    `> Fast, fixed-price USDC engineering for Telegram/Discord bots, x402 v2 APIs, Remote MCP servers, scrapers, and Cloudflare Workers dashboards. Portfolio: ${base}`,
    "",
    "## Fixed-Price Packages (USDC/USDT on Base, Arbitrum, Optimism, Polygon)",
    ...PACKAGES.map((p) => `- ${p.name} (${p.price}, ${p.eta}): ${p.features.join("; ")}`),
    "",
    "## Live Verifiable Production Deployments",
    ...PORTFOLIO_PROJECTS.map((p) => `- ${p.name}: ${p.liveUrl} | Source: ${p.githubUrl}`),
    "",
    `## Contact & Settlement`,
    `- Email: ${email}`,
    `- GitHub: https://github.com/${c.env?.GITHUB_HANDLE || "kene220"}`,
    `- EVM USDC Wallet: ${payTo}`,
  ];
  return c.text(lines.join("\n"));
});

app.get("/api/live-status", async (c) => {
  const services = await Promise.all(PORTFOLIO_PROJECTS.map((p) => probeService(c.env, p.id, p.liveUrl)));
  const allHealthy = services.every((s) => s.ok);
  return c.json({
    ok: allHealthy,
    checkedAt: new Date().toISOString(),
    onlineCount: services.filter((s) => s.ok).length,
    totalCount: services.length,
    services,
  });
});

app.get("/", (c) => {
  const publicUrl = (c.env?.PUBLIC_URL || new URL(c.req.url).origin).replace(/\/+$/, "");
  return c.html(
    renderStudioHtml({
      publicUrl,
      payTo: c.env?.PAY_TO_ADDRESS || "0xEb3fd321635A09e9e86269598edffA4e66997bEc",
      email: c.env?.CONTACT_EMAIL || "xtladf8@gmail.com",
      github: c.env?.GITHUB_HANDLE || "kene220",
    })
  );
});

export default app;
