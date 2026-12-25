/**
 * AEVINITY — one-click LinkedIn posting backend (Vercel Serverless Function)
 * POST /api/post-linkedin   { text, ping? }   header: x-aevinity-key
 *
 * LinkedIn Posts API (current): POST https://api.linkedin.com/rest/posts
 *  - scope: w_member_social (+ openid profile for person URN)
 *  - headers: Linkedin-Version: YYYYMM, X-Restli-Protocol-Version: 2.0.0
 *  - 201 + post URN in x-restli-id header
 * Env vars (Vercel project settings):
 *  LINKEDIN_TOKEN    — access token (OAuth 2.0 tools se, ~60 din valid)
 *  AEVINITY_POST_KEY  — shared secret (app ki setup card mein same key)
 */

// "little text" format: reserved chars must be escaped or LinkedIn eats them
function escapeLittleText(t) {
  return String(t)
    .replace(/\\/g, "\\\\")
    .replace(/([{}()@\[\]<>|*~_])/g, "\\$1")
    .replace(/#(?![0-9A-Za-z])/g, "\\#");
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, x-aevinity-key");
  res.setHeader("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
  if (req.method === "OPTIONS") return res.status(200).end();

  const key = req.headers["x-aevinity-key"] || (req.body && req.body.key) || "";
  const expected = (process.env.AEVINITY_POST_KEY || process.env.INFINYX_POST_KEY || "");
  if (!expected) return res.status(500).json({ ok: false, error: "Server setup pending: AEVINITY_POST_KEY env set nahi hai" });
  if (key !== expected) return res.status(403).json({ ok: false, error: "Key mismatch — app ki setup card mein wahi key daalo jo Vercel env mein hai" });

  const token = process.env.LINKEDIN_TOKEN || "";
  if (req.method === "GET" || (req.body && req.body.ping)) {
    return res.status(200).json({ ok: true, ping: true, tokenOk: !!token, msg: token ? "Backend + key OK — post kar sakti ho" : "Key OK, par LINKEDIN_TOKEN env missing" });
  }
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "POST use karo" });
  if (!token) return res.status(500).json({ ok: false, error: "LINKEDIN_TOKEN env set nahi hai — Vercel settings mein add karo" });

  const text = ((req.body && req.body.text) || "").trim();
  if (!text) return res.status(400).json({ ok: false, error: "Post text khaali hai" });
  if (text.length > 3000) return res.status(400).json({ ok: false, error: "3000 character limit — thoda chhota karo (" + text.length + ")" });

  try {
    // person URN — userinfo ka `sub` (cold start pe ek baar fetch, phir cache)
    if (!global.__aevinityLiUrn) {
      const ui = await fetch("https://api.linkedin.com/v2/userinfo", {
        headers: { Authorization: "Bearer " + token }
      });
      if (!ui.ok) {
        const d = await ui.text();
        return res.status(ui.status).json({ ok: false, error: "LinkedIn token invalid/expired (" + ui.status + ") — naya token generate karo", detail: d.slice(0, 300) });
      }
      const uj = await ui.json();
      if (!uj.sub) return res.status(502).json({ ok: false, error: "userinfo mein sub nahi mila — scopes check karo (openid profile)" });
      global.__aevinityLiUrn = "urn:li:person:" + uj.sub;
    }

    const body = {
      author: global.__aevinityLiUrn,
      commentary: escapeLittleText(text),
      visibility: "PUBLIC",
      distribution: {
        feedDistribution: "MAIN_FEED",
        targetEntities: [],
        thirdPartyDistributionChannels: []
      },
      lifecycleState: "PUBLISHED",
      isReshareDisabledByAuthor: false
    };

    const r = await fetch("https://api.linkedin.com/rest/posts", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
        "Linkedin-Version": "202611",
        "X-Restli-Protocol-Version": "2.0.0",
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });

    const id = r.headers.get("x-restli-id") || "";
    if (r.status === 201) return res.status(200).json({ ok: true, id: id, msg: "Posted ✓" });

    const detail = await r.text();
    return res.status(r.status).json({ ok: false, error: "LinkedIn " + r.status + " — post nahi gaya", detail: detail.slice(0, 400) });
  } catch (e) {
    return res.status(500).json({ ok: false, error: "Server error: " + (e && e.message ? e.message : String(e)) });
  }
};
