async function api(url, options = {}) {
  const res = await fetch(url, {
    method: options.method || "GET",
    headers: options.body !== void 0 ? { "Content-Type": "application/json" } : void 0,
    body: options.body !== void 0 ? JSON.stringify(options.body) : void 0,
    credentials: "same-origin"
  });
  if (!res.ok) {
    let msg = `Error ${res.status}`;
    try {
      const j = await res.json();
      if (j.error) msg = j.error;
    } catch {
    }
    throw new Error(msg);
  }
  return res.json();
}
function money(n) {
  return "C$ " + (n ?? 0).toLocaleString("es-NI", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function hoy() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function formatFecha(s) {
  if (!s) return "";
  return s.slice(0, 10);
}

export { api as a, formatFecha as f, hoy as h, money as m };
