// Generates project thumbnails and the OG image.
// Usage: node scripts/make-images.mjs
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";

const OUT = "public/projects";
mkdirSync(OUT, { recursive: true });

const C = {
  sand: "#fbf3e6",
  ink: "#10302c",
  teal: "#0a3936",
  night: "#072a28",
  mango: "#f6b03c",
  papaya: "#f2784b",
  hibiscus: "#e0457b",
  palm: "#1e6a47",
};

const fonts = `<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=DM+Sans:wght@400;600;700&family=JetBrains+Mono:wght@500&display=block" rel="stylesheet">`;

const shell = (body, w, h) => `<!doctype html><html><head>${fonts}<style>
*{box-sizing:border-box;margin:0}
body{width:${w}px;height:${h}px;overflow:hidden;font-family:'DM Sans',sans-serif;color:${C.sand};
background:radial-gradient(ellipse 70% 60% at 85% 115%, ${C.papaya}cc, transparent 70%),radial-gradient(ellipse 50% 50% at 0% 120%, ${C.hibiscus}66, transparent 70%),linear-gradient(160deg, ${C.night}, ${C.teal} 60%, #14504a);}
.d{font-family:'Bricolage Grotesque',sans-serif;font-weight:800;letter-spacing:-0.02em}
.m{font-family:'JetBrains Mono',monospace}
.chip{display:inline-block;padding:8px 16px;border-radius:999px;background:${C.sand}1f;font-weight:700;font-size:22px;margin-right:10px}
</style></head><body>${body}</body></html>`;

const tiles = {
  "agent-deck": shell(`
    <div style="padding:70px 80px">
      <div class="d" style="font-size:96px;line-height:1">Agent Deck</div>
      <div style="font-size:30px;margin-top:16px;opacity:.9">Long-running agents that wait for a human.</div>
    </div>
    <div style="position:absolute;left:80px;right:80px;bottom:70px;display:flex;gap:28px">
      <div style="flex:1;background:${C.sand};color:${C.ink};border-radius:28px;padding:30px 34px;box-shadow:0 30px 60px -30px #000">
        <div style="display:flex;justify-content:space-between;font-weight:700;font-size:20px;color:#a4401a"><span>NEEDS YOU</span><span>waiting 4m</span></div>
        <div class="d" style="font-size:36px;margin-top:10px">send_email</div>
        <div style="font-size:22px;margin-top:6px;color:#3d5752">Leaves your outbox. Can't be unsent.</div>
        <div style="display:flex;gap:14px;margin-top:22px">
          <div style="flex:1;text-align:center;padding:14px;border-radius:999px;background:${C.mango};font-weight:800;font-size:22px">Approve</div>
          <div style="flex:1;text-align:center;padding:14px;border-radius:999px;border:3px solid ${C.ink};font-weight:800;font-size:22px">Deny</div>
        </div>
      </div>
      <div class="m" style="flex:1;background:#00000040;border:2px solid ${C.sand}30;border-radius:28px;padding:30px 34px;font-size:21px;line-height:1.7">
        <div style="opacity:.7">id: 1041</div><div>event: step</div>
        <div style="opacity:.7">id: 1042</div><div style="color:${C.mango}">event: awaiting_approval</div>
        <div style="opacity:.7">Last-Event-ID: 1042</div><div style="color:${C.papaya}">resume ✓</div>
      </div>
    </div>`, 1280, 800),
  "model-operator": shell(`
    <div style="padding:70px 80px">
      <div class="d" style="font-size:96px;line-height:1">Model Operator</div>
      <div style="font-size:30px;margin-top:16px;opacity:.9">AI model deployments, reconciled at the edge.</div>
    </div>
    <div style="position:absolute;left:80px;right:80px;bottom:70px;display:flex;gap:28px;align-items:stretch">
      <div class="m" style="flex:1.1;background:#00000040;border:2px solid ${C.sand}30;border-radius:28px;padding:28px 32px;font-size:21px;line-height:1.65">
        <div><span style="color:${C.mango}">kind:</span> ModelDeployment</div>
        <div><span style="color:${C.mango}">spec:</span></div>
        <div>&nbsp;&nbsp;modelName: sentiment-analyzer</div>
        <div>&nbsp;&nbsp;replicas: 2</div>
        <div>&nbsp;&nbsp;port: 8080</div>
      </div>
      <div style="display:flex;align-items:center;font-size:56px;color:${C.mango}">→</div>
      <div style="flex:1;display:grid;grid-template-columns:1fr 1fr;gap:16px">
        ${["Deployment", "Service", "pod 1/2", "pod 2/2"].map((t, i) => `<div style="background:${[C.sand, C.sand, C.mango, C.papaya][i]};color:${C.ink};border-radius:22px;display:grid;place-items:center;font-weight:800;font-size:24px">${t}</div>`).join("")}
      </div>
    </div>`, 1280, 800),
  "bigshot-bets": shell(`
    <div style="padding:70px 80px">
      <div class="d" style="font-size:96px;line-height:1">BigShot Bets</div>
      <div style="font-size:30px;margin-top:16px;opacity:.9">Real-time sports arbitrage across 50+ sportsbooks.</div>
    </div>
    <div style="position:absolute;left:80px;right:80px;bottom:70px;background:${C.sand};color:${C.ink};border-radius:28px;padding:26px 34px;box-shadow:0 30px 60px -30px #000">
      <div style="display:grid;grid-template-columns:2fr 1fr 1fr 1fr;font-weight:700;font-size:20px;color:#3d5752;padding-bottom:12px;border-bottom:2px solid #10302c22">
        <span>Market</span><span>Book A</span><span>Book B</span><span>Edge</span></div>
      ${[["Home ML", "+150", "-140", "2.4%"], ["Away ML", "+132", "-155", "1.8%"], ["Over 47.5", "-105", "+112", "1.1%"]].map((r) => `<div style="display:grid;grid-template-columns:2fr 1fr 1fr 1fr;font-size:26px;font-weight:700;padding:14px 0;border-bottom:2px solid #10302c11"><span>${r[0]}</span><span class="m">${r[1]}</span><span class="m">${r[2]}</span><span style="color:#a4401a">${r[3]}</span></div>`).join("")}
      <div style="font-size:16px;color:#3d5752;margin-top:10px">Illustrative odds</div>
    </div>`, 1280, 800),
  assaybench: shell(`
    <div style="padding:70px 80px">
      <div class="d" style="font-size:96px;line-height:1">AssayBench</div>
      <div style="font-size:30px;margin-top:16px;opacity:.9">An environment that tests LLM agents on messy drug-discovery data.</div>
    </div>
    <div style="position:absolute;left:80px;right:80px;bottom:70px;display:flex;gap:28px">
      <div class="m" style="flex:1.2;background:#00000040;border:2px solid ${C.sand}30;border-radius:28px;padding:28px 32px;font-size:21px;line-height:1.7">
        <div style="opacity:.7">step 1: query_table</div>
        <div style="opacity:.7">step 2: summarize_column</div>
        <div style="color:${C.mango}">step 3: units: nM, uM, mM</div>
        <div style="opacity:.7">step 4: convert, then aggregate</div>
        <div style="color:${C.papaya}">answer: value, units, support</div>
      </div>
      <div style="flex:1;background:${C.sand};color:${C.ink};border-radius:28px;padding:28px 34px;box-shadow:0 30px 60px -30px #000">
        <div style="font-weight:700;font-size:20px;color:#3d5752">SUCCESS RATE, 33 TASKS</div>
        <div style="display:flex;align-items:baseline;gap:14px;margin-top:14px"><span class="d" style="font-size:56px">15.2%</span><span style="font-size:22px;font-weight:700">no tools</span></div>
        <div style="display:flex;align-items:baseline;gap:14px"><span class="d" style="font-size:56px;color:#a4401a">84.8%</span><span style="font-size:22px;font-weight:700">ReAct with tools</span></div>
        <div style="font-size:16px;color:#3d5752;margin-top:8px">Figures from the project README</div>
      </div>
    </div>`, 1280, 800),
  dunning: shell(`
    <div style="padding:70px 80px">
      <div class="d" style="font-size:96px;line-height:1">Dunning</div>
      <div style="font-size:30px;margin-top:16px;opacity:.9">A collections agent that waits for a human.</div>
    </div>
    <div style="position:absolute;left:80px;right:80px;bottom:70px;display:flex;gap:28px">
      <div style="flex:1.2;background:${C.sand};color:${C.ink};border-radius:28px;padding:30px 34px;box-shadow:0 30px 60px -30px #000">
        <div style="display:flex;justify-content:space-between;font-weight:700;font-size:20px;color:#a4401a"><span>PENDING APPROVAL</span><span>draft_email</span></div>
        <div class="d" style="font-size:34px;margin-top:10px">Reply to payment claim</div>
        <div style="font-size:21px;margin-top:6px;color:#3d5752">We have not yet located a payment for the invoice. Could you share the wire reference?</div>
        <div style="display:flex;gap:14px;margin-top:20px">
          <div style="flex:1;text-align:center;padding:12px;border-radius:999px;background:${C.mango};font-weight:800;font-size:21px">Approve</div>
          <div style="flex:1;text-align:center;padding:12px;border-radius:999px;border:3px solid ${C.ink};font-weight:800;font-size:21px">Reject</div>
        </div>
        <div style="font-size:16px;color:#3d5752;margin-top:10px">Illustrative draft, synthetic data</div>
      </div>
      <div style="flex:1;background:#00000040;border:2px solid ${C.sand}30;border-radius:28px;padding:28px 34px">
        <div style="font-weight:700;font-size:20px;opacity:.75">EVAL SUITE, 25 CASES</div>
        <div style="display:flex;align-items:baseline;gap:14px;margin-top:14px"><span class="d" style="font-size:64px;color:${C.mango}">23/25</span><span style="font-size:22px;font-weight:700">cases passed</span></div>
        <div style="font-size:22px;margin-top:10px;font-weight:600">0 guardrail violations</div>
        <div style="font-size:16px;opacity:.7;margin-top:12px">Figures from the project README</div>
      </div>
    </div>`, 1280, 800),
};

const live = [
  { slug: "should-i-apply", url: "https://speedrun-should-i-apply.vercel.app" },
  { slug: "tavus-lead-qualifier", url: "https://tavus-lead-qualifier.vercel.app" },
  { slug: "polymarket-copy-trader", url: "https://polymarket-copy-trader-beta.vercel.app/showcase" },
];

const og = shell(`
  <div style="padding:80px 90px">
    <div style="font-size:30px;font-weight:700;color:${C.mango}">Hello · Hola · Olá · Vanakkam · Namaskaram</div>
    <div class="d" style="font-size:110px;line-height:1;margin-top:22px">Vikaas Venkatesh</div>
    <div class="d" style="font-size:52px;line-height:1.1;margin-top:26px;max-width:900px">I build AI agents that people <span style="color:${C.mango}">actually use.</span></div>
    <div style="font-size:28px;margin-top:28px;opacity:.92">AI engineer at Merck · Founder of Spearflow · UMD CS + Finance ’26</div>
  </div>
  <div style="position:absolute;right:90px;bottom:-110px;width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,#ffd27a,${C.mango} 40%,${C.papaya} 66%,${C.hibiscus});box-shadow:0 0 120px 40px ${C.papaya}77"></div>`, 1200, 630);

const browser = await chromium.launch();

async function renderHtml(html, w, h, path) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.setContent(html, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path });
  await page.close();
  console.log("wrote", path);
}

// Optional: `node scripts/make-images.mjs <slug>` renders only that tile.
const only = process.argv[2];
if (only) {
  await renderHtml(tiles[only], 1280, 800, `${OUT}/${only}.png`);
  await browser.close();
  process.exit(0);
}
for (const [slug, html] of Object.entries(tiles)) {
  await renderHtml(html, 1280, 800, `${OUT}/${slug}.png`);
}
await renderHtml(og, 1200, 630, "app/opengraph-image.png");
await renderHtml(og, 1200, 630, "app/twitter-image.png");
const ogAlt = "Vikaas Venkatesh: I build AI agents that people actually use.";
writeFileSync("app/opengraph-image.alt.txt", ogAlt);
writeFileSync("app/twitter-image.alt.txt", ogAlt);

for (const { slug, url } of live) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.goto(url, { waitUntil: "networkidle", timeout: 45000 }).catch(() => {});
  await page.waitForTimeout(2500);
  await page.screenshot({ path: `${OUT}/${slug}.png` });
  await page.close();
  console.log("wrote", slug, url);
}

// Live Ticket is mobile-first: capture a phone viewport and frame it on a branded tile.
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await page.goto("https://live-ticket-psi.vercel.app", { waitUntil: "networkidle", timeout: 45000 }).catch(() => {});
  await page.waitForTimeout(3500);
  const shot = (await page.screenshot()).toString("base64");
  await page.close();
  const html = shell(`
    <div style="position:absolute;left:80px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;width:560px">
      <div class="d" style="font-size:92px;line-height:1">Live Ticket</div>
      <div style="font-size:30px;margin-top:18px;opacity:.92">Live sports prediction markets, built for your thumb.</div>
      <div style="margin-top:30px"><span class="chip">Real Polymarket prices</span></div>
    </div>
    <div style="position:absolute;right:110px;top:60px;width:330px;height:714px;border-radius:44px;border:10px solid #05201e;overflow:hidden;box-shadow:0 40px 80px -30px #000">
      <img src="data:image/png;base64,${shot}" style="width:100%;display:block">
    </div>`, 1280, 800);
  await renderHtml(html, 1280, 800, `${OUT}/live-ticket.png`);
}

await browser.close();
