export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).send("Faqat POST ruxsat etilgan");
  }

  const { data } = req.body || {};
  if (!data) {
    return res.status(400).send("Bo'sh data");
  }

  const targetUrl = process.env.TARGET_URL;

  if (targetUrl) {
    try {
      await fetch(targetUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          direction: "one-way",
          timestamp: new Date().toISOString(),
          data
        })
      });
    } catch (err) {
      // Hali tashqi broker ulanmagan bo'lsa ham xatolik bilan yiqilmaydi
    }
  }

  return res.status(200).send("Qabul qilindi (bir tomonlama oqim)");
}
