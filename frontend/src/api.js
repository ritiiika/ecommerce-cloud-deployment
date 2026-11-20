// Talks to the existing FastAPI backend. Falls back to demo data if it is unreachable.
const SEED = [
 ["LAPTOP-001",'Pro Laptop 15"',"High-performance laptop",1299.99,50],["PHONE-001","Smartphone X12","Latest flagship phone",799.99,100],
 ["TABLET-001","Tablet Pro 11","Lightweight tablet",599.99,75],["HEADPHONE-001","Noise-Cancel Headphones","Premium over-ear",249.99,200],
 ["KEYBOARD-001","Mechanical Keyboard","RGB mechanical keyboard",129.99,150],["MOUSE-001","Wireless Mouse","Ergonomic wireless mouse",59.99,300],
 ["MONITOR-001",'27" 4K Monitor',"Ultra-sharp 4K display",449.99,60],["SSD-001","1TB NVMe SSD","Fast NVMe solid state drive",89.99,500],
].map(([sku,name,description,price,stock_quantity])=>({id:sku,sku,name,description,price,stock_quantity,is_active:true}));
export const state = { demo: false };
async function req(path, opts = {}) {
  const r = await fetch(path, { ...opts, headers: { "Content-Type": "application/json", ...(opts.headers || {}) } });
  if (!r.ok) { let d = r.statusText; try { const j = await r.json(); d = typeof j.detail === "string" ? j.detail : JSON.stringify(j.detail); } catch {} throw new Error(d); }
  return r.json();
}
export async function listProducts(q = "") {
  try { const d = await req(`/api/v1/products?page_size=100${q ? `&q=${encodeURIComponent(q)}` : ""}`); state.demo = false; return d.items; }
  catch { state.demo = true; return SEED.filter(p => (p.name + p.sku).toLowerCase().includes(q.toLowerCase())); }
}
export const createOrder = (email, cart) => req("/api/v1/orders", { method: "POST", body: JSON.stringify({
  idempotency_key: crypto.randomUUID(), customer_email: email, items: cart.map(i => ({ product_id: i.id, quantity: i.qty })) }) });
export const getOrder = id => req(`/api/v1/orders/${id}`);
export const getHealth = async () => { const o = {}; for (const k of ["health", "readiness", "metrics"]) { try { o[k] = await req("/" + k); } catch (e) { o[k] = { error: e.message }; } } return o; };
const adm = key => ({ "X-API-Key": key, "X-Admin-User": "orbit-console" });
export const adminCreate = (key, p) => req("/api/v1/products", { method: "POST", headers: adm(key), body: JSON.stringify(p) });
export const adminStock = (key, id, quantity_delta, reason) => req(`/api/v1/products/${id}/stock`, { method: "POST", headers: adm(key), body: JSON.stringify({ quantity_delta, reason }) });
export const adminAudit = (key, id) => req(`/api/v1/products/${id}/audit`, { headers: adm(key) });
