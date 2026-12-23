export default {
  async fetch(req, env) {
    if (new URL(req.url).pathname !== "/api/enquiry") return env.ASSETS.fetch(req);
    if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
    let d;
    try { d = await req.json(); } catch { return new Response("Bad request", { status: 400 }); }
    const c = (v, n) => String(v ?? "").trim().slice(0, n);
    if (d?.website) return Response.json({ ok: true }); // spam trap
    const name = c(d?.name, 80), phone = c(d?.phone, 20);
    if (!name || !phone) return new Response("Name and phone required", { status: 400 });
    await env.DB.prepare("INSERT INTO enquiries (name, phone, service, message) VALUES (?, ?, ?, ?)")
      .bind(name, phone, c(d.service, 60), c(d.message, 1000)).run();
    return Response.json({ ok: true });
  },
};
