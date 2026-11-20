import { useEffect, useState, useCallback } from "react";
import * as api from "./api.js";

const CATS = { LAPTOP: ["Computers", "💻"], PHONE: ["Mobiles", "📱"], TABLET: ["Mobiles", "📟"], HEADPHONE: ["Audio", "🎧"], KEYBOARD: ["Accessories", "⌨️"], MOUSE: ["Accessories", "🖱️"], MONITOR: ["Displays", "🖥️"], SSD: ["Storage", "💾"] };
const catOf = p => (CATS[p.sku.split("-")[0]] || ["More", "🛍️"])[0];
const iconOf = p => (CATS[p.sku.split("-")[0]] || ["", "🛍️"])[1];
const NAV = ["Computers", "Mobiles", "Audio", "Accessories", "Displays", "Storage"];
const money = n => "$" + Number(n).toFixed(2);
const PAL = [["#FF5CA8", "#FFB86B"], ["#00F0FF", "#BC6CFF"], ["#9792CB", "#AA74A0"], ["#E2C99E", "#FF5CA8"], ["#414B9E", "#00F0FF"]];
const tint = p => { const [a, b] = PAL[[...p.sku].reduce((s, c) => s + c.charCodeAt(0), 0) % PAL.length]; return `linear-gradient(135deg,${a},${b})`; };
const parse = () => { const [pg = "home", arg = ""] = location.hash.slice(2).split("/"); return [pg, decodeURIComponent(arg)]; };

export default function App() {
  const [[page, arg], setR] = useState(parse());
  const [cart, setCart] = useState([]); const [items, setItems] = useState([]); const [text, setText] = useState(""); const [sc, setSc] = useState("All");
  useEffect(() => { const f = () => { setR(parse()); scrollTo(0, 0); }; addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); }, []);
  useEffect(() => { api.listProducts().then(setItems); }, [page]);
  const add = (p, n = 1) => setCart(c => c.find(i => i.id === p.id) ? c.map(i => i.id === p.id ? { ...i, qty: Math.min(i.qty + n, p.stock_quantity) } : i) : [...c, { ...p, qty: Math.min(n, p.stock_quantity) }]);
  const count = cart.reduce((a, i) => a + i.qty, 0);
  const go = e => { e.preventDefault(); location.hash = `#/shop/${encodeURIComponent(text)}|${sc}`; };
  const props = { items, add, cart, setCart };
  return (<>
    <header className="top">
      <a className="logo" href="#/home">ORBIT</a>
      <a className="tl" href="#/account"><small>Hello, Ritika</small>Account</a>
      <form className="search" onSubmit={go} role="search">
        <select value={sc} onChange={e => setSc(e.target.value)} aria-label="Category"><option>All</option>{NAV.map(c => <option key={c}>{c}</option>)}</select>
        <input value={text} onChange={e => setText(e.target.value)} placeholder="Search ORBIT" aria-label="Search"/><button>Search</button></form>
      <a className="tl" href="#/orders"><small>Returns &</small>Orders</a>
      <a className="tl" href="#/cart"><small>{count} items</small>🛒 Cart</a>
    </header>
    <nav className="sub"><a href="#/shop">All</a>{NAV.map(c => <a key={c} className={arg.endsWith("|" + c) ? "on" : ""} href={`#/shop/|${c}`}>{c}</a>)}<a href="#/deals">Today's deals</a><a href="#/cloud">Cloud radar</a><a href="#/pipeline">Pipeline</a></nav>
    <main className="wrap">
      {page === "home" && <Home {...props} />}
      {page === "shop" && <Shop {...props} arg={arg} />}
      {page === "deals" && <Deals {...props} />}
      {page === "product" && <Product {...props} id={arg} />}
      {page === "cart" && <CartPage {...props} />}
      {page === "orders" && <Orders />}
      {page === "account" && <About />}
      {page === "cloud" && <Cloud />}
      {page === "pipeline" && <Pipeline />}
      {page === "admin" && <Admin />}
      {page === "about" && <About />}
    </main>
    <footer className="foot"><div className="cols">
      <div><h3>Shop</h3>{NAV.map(c => <a key={c} href={`#/shop/|${c}`}>{c}</a>)}</div>
      <div><h3>Your account</h3><a href="#/orders">Track an order</a><a href="#/cart">Cart</a><a href="#/account">Account</a></div>
      <div><h3>Platform</h3><a href="#/cloud">Cloud radar</a><a href="#/pipeline">CI/CD pipeline</a><a href="#/admin">Seller admin</a></div>
      <div><h3>About</h3><a href="#/about">About ORBIT</a><p className="tag">Concept store on a FastAPI + PostgreSQL + Docker + Terraform stack.</p></div></div></footer>
  </>);
}

function Card({ p, add }) {
  return (<div className="pc"><a href={`#/product/${p.id}`} className="thumb" style={{ background: tint(p) }} aria-label={p.name}>{iconOf(p)}</a>
    {p.price < 100 && <span className="badge">Under $100</span>}
    <h3><a href={`#/product/${p.id}`}>{p.name}</a></h3><div className="tag">{p.description}</div><div className="price">{money(p.price)}</div>
    <div className={p.stock_quantity < 20 ? "low" : "ok"}>{p.stock_quantity < 1 ? "Out of stock" : p.stock_quantity < 20 ? `Only ${p.stock_quantity} left` : "In stock"}</div>
    <button className="btn" disabled={p.stock_quantity < 1} onClick={() => add(p)}>Add to cart</button></div>);
}

function Home({ items, add }) {
  const slides = [["Y2K tech drop", "Laptops, phones and gear in neon.", "#/shop/|Computers"], ["Under $100", "Small price, big glow-up.", "#/deals"], ["Always on", "Watch the cloud that runs this store.", "#/cloud"]];
  const [i, setI] = useState(0); useEffect(() => { const t = setInterval(() => setI(x => (x + 1) % 3), 5000); return () => clearInterval(t); }, []);
  const s = slides[i], act = items.filter(p => p.is_active);
  return (<>
    <section className="hero"><div className="dots"/><h1>{s[0]}</h1><p>{s[1]}</p><div><a className="btn alt" href={s[2]}>Shop now</a></div>
      <div className="ctl">{slides.map((_, k) => <i key={k} className={k === i ? "on" : ""} onClick={() => setI(k)}/>)}</div></section>
    <div className="tiles">{NAV.map((c, k) => <a key={c} className="tile" href={`#/shop/|${c}`} style={{ background: PAL[k % 5][0] === "#E2C99E" ? "#852736" : `linear-gradient(135deg,${PAL[k % 5][0]},${PAL[(k + 2) % 5][1]})`, color: "#0B0F2B" }}><span style={{ fontSize: "2rem" }}>{iconOf({ sku: ["LAPTOP", "PHONE", "HEADPHONE", "MOUSE", "MONITOR", "SSD"][k] })}</span><b>{c}</b></a>)}</div>
    <section className="sec"><h2>Best picks for you</h2><div className="rail">{act.slice(0, 8).map(p => <Card key={p.id} p={p} add={add}/>)}</div></section>
    <section className="sec"><h2>Under $100</h2><div className="rail">{act.filter(p => p.price < 100).map(p => <Card key={p.id} p={p} add={add}/>)}</div></section>
  </>);
}

function Shop({ items, add, arg }) {
  const [q0, c0] = arg.split("|"); const [cat, setCat] = useState(c0 || "All"); const [max, setMax] = useState(2000); const [stock, setStock] = useState(false); const [sort, setSort] = useState("rel");
  useEffect(() => setCat(c0 || "All"), [c0]);
  const q = (q0 || "").toLowerCase();
  const list = items.filter(p => p.is_active && (cat === "All" || catOf(p) === cat) && p.price <= max && (!stock || p.stock_quantity > 0) && (p.name + p.sku + p.description).toLowerCase().includes(q))
    .sort((a, b) => sort === "lo" ? a.price - b.price : sort === "hi" ? b.price - a.price : 0);
  return (<div className="layout">
    <aside className="side"><h3>Category</h3>{["All", ...NAV].map(c => <label key={c}><input type="radio" checked={cat === c} onChange={() => setCat(c)}/> {c}</label>)}
      <h3>Max price: {money(max)}</h3><input type="range" min="50" max="2000" step="50" value={max} onChange={e => setMax(+e.target.value)} aria-label="Max price"/>
      <h3>Availability</h3><label><input type="checkbox" checked={stock} onChange={e => setStock(e.target.checked)}/> In stock only</label></aside>
    <section><div className="row" style={{ border: 0 }}><b>{list.length} results{q ? ` for "${q0}"` : ""}</b>
      <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort"><option value="rel">Featured</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option></select></div>
      {api.state.demo && <div className="note">Backend not reachable, showing demo products.</div>}
      {!list.length && <p className="tag">No products match these filters. Raise the max price or pick All categories.</p>}
      <div className="grid">{list.map(p => <Card key={p.id} p={p} add={add}/>)}</div></section></div>);
}

const Deals = ({ items, add }) => (<section className="sec"><h2>Today's deals: everything under $150</h2><div className="grid">{items.filter(p => p.is_active && p.price < 150).map(p => <Card key={p.id} p={p} add={add}/>)}</div></section>);

function Product({ items, add, id }) {
  const p = items.find(x => x.id === id); const [n, setN] = useState(1);
  if (!p) return <p className="tag">Loading product... or it no longer exists. <a href="#/shop">Back to shop</a></p>;
  return (<><p className="tag"><a href="#/shop">Shop</a> / <a href={`#/shop/|${catOf(p)}`}>{catOf(p)}</a> / {p.name}</p>
    <div className="detail"><div className="thumb" style={{ background: tint(p) }}>{iconOf(p)}</div>
      <div><h1 style={{ fontSize: "1.8rem" }}>{p.name}</h1><p>{p.description}</p><div className="price" style={{ fontSize: "1.8rem" }}>{money(p.price)}</div><div className="tag">SKU {p.sku}</div></div>
      <div className="buy"><div className={p.stock_quantity < 20 ? "low" : "ok"}>{p.stock_quantity < 1 ? "Out of stock" : `${p.stock_quantity} in stock`}</div>
        <p>Quantity <span className="qty"><button onClick={() => setN(Math.max(1, n - 1))}>-</button><span>{n}</span><button onClick={() => setN(Math.min(p.stock_quantity, n + 1))}>+</button></span></p>
        <button className="btn" disabled={p.stock_quantity < 1} onClick={() => add(p, n)}>Add to cart</button>{" "}
        <button className="btn alt" disabled={p.stock_quantity < 1} onClick={() => { add(p, n); location.hash = "#/cart"; }}>Buy now</button></div></div></>);
}

function CartPage({ cart, setCart }) {
  const [email, setEmail] = useState(""); const [msg, setMsg] = useState(null); const [busy, setBusy] = useState(false);
  const total = cart.reduce((a, i) => a + i.qty * i.price, 0);
  const chg = (id, d) => setCart(c => c.map(i => i.id === id ? { ...i, qty: Math.max(0, Math.min(i.qty + d, i.stock_quantity)) } : i).filter(i => i.qty));
  const place = async () => { setBusy(true); setMsg(null); try { const o = await api.createOrder(email, cart); setCart([]); sessionStorage.setItem("lastOrder", o.id); setMsg({ ok: true, t: `Order placed. Your order ID is ${o.id}` }); } catch (e) { setMsg({ ok: false, t: e.message }); } finally { setBusy(false); } };
  return (<div className="layout" style={{ gridTemplateColumns: "1fr 320px" }}>
    <section className="sec" style={{ marginTop: 0 }}><h2>Shopping cart</h2>
      {!cart.length && <p className="tag">Your cart is empty. <a href="#/shop">Continue shopping</a></p>}
      {cart.map(i => <div className="row" key={i.id}><div><b>{i.name}</b><div className="tag">{money(i.price)} each</div></div>
        <span className="qty"><button onClick={() => chg(i.id, -1)}>-</button><span>{i.qty}</span><button onClick={() => chg(i.id, 1)}>+</button></span><b>{money(i.price * i.qty)}</b></div>)}</section>
    <aside className="sec f" style={{ marginTop: 0 }}><h2>Order summary</h2><div className="row"><span>Subtotal</span><b className="price">{money(total)}</b></div>
      <input type="email" placeholder="Email for order updates" value={email} onChange={e => setEmail(e.target.value)} aria-label="Email"/>
      <button className="btn" disabled={busy || !cart.length || !email.includes("@")} onClick={place}>{busy ? "Placing order..." : "Place your order"}</button>
      {msg && <p className={msg.ok ? "ok" : "bad"}>{msg.t} {msg.ok && <a href="#/orders">Track it</a>}</p>}</aside></div>);
}

function Orders() {
  const [id, setId] = useState(sessionStorage.getItem("lastOrder") || ""); const [o, setO] = useState(null); const [err, setErr] = useState("");
  const find = async () => { setErr(""); setO(null); try { setO(await api.getOrder(id.trim())); } catch (e) { setErr(e.message); } };
  return (<section className="sec"><h2>Your orders</h2><div className="f"><input placeholder="Order ID" value={id} onChange={e => setId(e.target.value)} aria-label="Order ID"/><button className="btn" onClick={find}>Find order</button></div>
    {err && <p className="bad">{err}</p>}
    {o && <div style={{ marginTop: "1rem" }}><h3>Status: <span className="ok">{o.status}</span></h3><div className="tag">{o.customer_email} · {new Date(o.created_at).toLocaleString()}</div>
      {o.items.map(i => <div className="row" key={i.id}><span>{i.product_name} × {i.quantity}</span><b>{money(i.unit_price * i.quantity)}</b></div>)}<div className="row"><b>Total</b><b className="price">{money(o.total_amount)}</b></div></div>}</section>);
}

function Cloud() {
  const [h, setH] = useState(null); const load = useCallback(() => api.getHealth().then(setH), []);
  useEffect(() => { load(); const t = setInterval(load, 10000); return () => clearInterval(t); }, [load]);
  return (<section className="sec"><h2>Cloud radar</h2><p className="tag">Live checks against your API, every 10 seconds.</p>
    <div className="grid">{[["health", "Liveness"], ["readiness", "Readiness (database)"], ["metrics", "Metrics"]].map(([k, t]) => <div className="pc" key={k}><b><span className={"pulse" + (h && h[k]?.error ? " bad" : "")}/>{t}</b><pre>{h ? JSON.stringify(h[k], null, 1) : "Checking..."}</pre></div>)}</div>
    <button className="btn" onClick={load}>Refresh now</button></section>);
}

function Pipeline() {
  const st = [["Lint", "Ruff check and format"], ["Test", "Pytest, coverage"], ["Scan", "Trivy image scan"], ["Build", "Docker image to GHCR"], ["Deploy", "AWS ECS Fargate or SSH host"]];
  return (<section className="sec"><h2>CI/CD pipeline and infrastructure</h2><div className="steps">{st.map(([t, d]) => <div className="step" key={t}><b>{t}</b><div className="tag">{d}</div></div>)}</div>
    <pre>{`Browser -> Nginx (TLS, rate limit) -> FastAPI -> PostgreSQL 16
GitHub push -> Actions -> GHCR image -> ECS Fargate
Terraform: VPC, ECS, RDS, ALB, IAM, S3 backups
Scripts: backup / restore / rollback (.sh and .ps1)`}</pre></section>);
}

function Admin() {
  const [key, setKey] = useState(""); const [items, setItems] = useState([]); const [out, setOut] = useState("");
  const [p, setP] = useState({ sku: "", name: "", description: "", price: "", stock_quantity: 0 }); const [sel, setSel] = useState(""); const [d, setD] = useState(0); const [why, setWhy] = useState("");
  const load = () => api.listProducts().then(setItems); useEffect(() => { load(); }, []);
  const run = async fn => { try { setOut(JSON.stringify(await fn(), null, 1)); load(); } catch (e) { setOut("Error: " + e.message); } };
  return (<section className="sec"><h2>Seller admin</h2><div className="f"><input type="password" placeholder="Admin API key (kept in this tab only)" value={key} onChange={e => setKey(e.target.value)} aria-label="Admin API key"/></div>
    <div className="grid" style={{ marginTop: "1rem" }}>
      <div className="pc f"><b>Add product</b>{["sku", "name", "description", "price", "stock_quantity"].map(f => <input key={f} placeholder={f} value={p[f]} onChange={e => setP({ ...p, [f]: e.target.value })}/>)}
        <button className="btn" onClick={() => run(() => api.adminCreate(key, { ...p, price: String(p.price), stock_quantity: +p.stock_quantity }))}>Create product</button></div>
      <div className="pc f"><b>Adjust stock</b><select value={sel} onChange={e => setSel(e.target.value)} aria-label="Product"><option value="">Choose product</option>{items.map(i => <option key={i.id} value={i.id}>{i.name} ({i.stock_quantity})</option>)}</select>
        <input type="number" value={d} onChange={e => setD(+e.target.value)} aria-label="Change"/><input placeholder="Reason" value={why} onChange={e => setWhy(e.target.value)}/>
        <button className="btn" disabled={!sel || !why} onClick={() => run(() => api.adminStock(key, sel, d, why))}>Update stock</button>
        <button className="btn ghost" disabled={!sel} onClick={() => run(() => api.adminAudit(key, sel))}>Audit history</button></div></div>{out && <pre>{out}</pre>}</section>);
}

const About = () => (<section className="sec"><h2>About ORBIT</h2><p style={{ maxWidth: "62ch" }}>A concept store built on a containerized e-commerce API (FastAPI, PostgreSQL, Docker, Nginx, GitHub Actions, Terraform) from the Cloud Deployment and CI/CD assignment. Orders are idempotent and stock-checked by the backend; admin changes are audited.</p></section>);
