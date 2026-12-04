import express from "express";
import crypto from "node:crypto";

const app = express();
app.use(express.json({
  verify: (req, _res, buf) => { req.rawBody = buf; }
}));

const { PORT = 3000, VERIFY_TOKEN, WHATSAPP_TOKEN, PHONE_NUMBER_ID, APP_SECRET } = process.env;

// Dashboard status aman: tidak menampilkan token / data sensitif apa pun
app.get("/", (_req, res) => {
  res.set({
    "Content-Security-Policy": "default-src 'self'",
    "X-Frame-Options": "DENY",
    "X-Content-Type-Options": "nosniff"
  }).json({ status: "ok", service: "bot-wa", webhook: "/webhook" });
});

// Verifikasi webhook oleh Meta
app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];
  if (mode === "subscribe" && token && VERIFY_TOKEN && token === VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
});

function validSignature(req) {
  if (!APP_SECRET) return false;
  const sig = req.get("X-Hub-Signature-256") || "";
  const expected = "sha256=" + crypto.createHmac("sha256", APP_SECRET).update(req.rawBody || Buffer.from("")).digest("hex");
  const a = Buffer.from(sig), b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

async function sendText(to, body) {
  if (!WHATSAPP_TOKEN || !PHONE_NUMBER_ID) return;
  await fetch(`https://graph.facebook.com/v21.0/${PHONE_NUMBER_ID}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${WHATSAPP_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({ messaging_product: "whatsapp", to, type: "text", text: { body } })
  });
}

app.post("/webhook", async (req, res) => {
  if (!validSignature(req)) return res.sendStatus(403);
  res.sendStatus(200);
  try {
    const msg = req.body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
    if (!msg || msg.type !== "text") return;
    const text = (msg.text?.body || "").trim().toLowerCase();
    const reply = text === "halo" ? "Halo! Bot WA aktif. Ketik help untuk bantuan."
      : text === "help" ? "Perintah: halo, help"
      : "Pesan diterima. Ketik help untuk daftar perintah.";
    await sendText(msg.from, reply);
  } catch (e) { console.error("webhook error", e?.message); }
});

app.listen(PORT, () => console.log(`bot-wa jalan di port ${PORT}`));
