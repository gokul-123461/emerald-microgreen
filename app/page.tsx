"use client";
import { useEffect, useMemo, useRef, useState } from "react";
const api = async (b: any) => { const r = await fetch("/api", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) }); const j = await r.json(); if (!r.ok) throw new Error(j.error || "Error"); return j; };
const inr = (n: number) => "₹" + Math.round(n);
const CSS = `
*{box-sizing:border-box}html{scroll-behavior:smooth}body{background:#fbfefb}
.emd{max-width:1180px;margin:auto;padding:0 18px 90px;color:#0d2b1d;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;overflow-x:clip}
.emd button{font-family:inherit}
.top{position:sticky;top:10px;z-index:60;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin:12px 0;padding:10px 14px;background:rgba(255,255,255,.82);backdrop-filter:blur(14px);border:1px solid #dff0e4;border-radius:20px;box-shadow:0 12px 34px rgba(6,80,50,.10)}
.logo{display:flex;align-items:center;gap:10px;font-size:clamp(20px,3vw,28px);font-weight:900;letter-spacing:-.5px}
.logoMark{width:44px;height:44px;display:grid;place-items:center;font-size:26px;border-radius:14px;background:linear-gradient(145deg,#d9f99d,#22c55e);box-shadow:0 10px 22px rgba(34,197,94,.35),inset 0 2px 3px #fff9;animation:bob 3.2s ease-in-out infinite}
.logo small{display:block;font-size:11px;letter-spacing:2.5px;color:#059669;font-weight:800}
.nav{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.btn{background:linear-gradient(145deg,#059669,#047857);color:#fff;border:0;padding:11px 17px;border-radius:999px;cursor:pointer;font-weight:800;box-shadow:0 8px 20px rgba(5,150,105,.28),inset 0 1px 2px #fff7;transition:transform .18s,box-shadow .18s}
.btn:hover{transform:translateY(-2px) scale(1.02);box-shadow:0 14px 28px rgba(5,150,105,.35)}
.btn:active{transform:scale(.96)}.btn:disabled{opacity:.45;cursor:not-allowed;transform:none}
.btnGhost{background:#e9f7ee;color:#065f46;box-shadow:none;border:1px solid #cdeeda}
.btnDark{background:linear-gradient(145deg,#123524,#0a1f16)}
.cartBtn{position:relative}
.badge{position:absolute;top:-7px;right:-5px;min-width:22px;height:22px;padding:0 5px;display:grid;place-items:center;background:#f59e0b;color:#fff;font-size:12px;border-radius:999px;border:2px solid #fff;animation:pop .45s cubic-bezier(.2,2.4,.4,1)}
@keyframes pop{0%{transform:scale(.3)}60%{transform:scale(1.45)}100%{transform:scale(1)}}
@keyframes bob{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-5px) rotate(3deg)}}
.marquee{overflow:hidden;border-radius:999px;background:linear-gradient(90deg,#065f46,#059669,#16a34a,#065f46);color:#ecfdf5;font-weight:800;font-size:13px;letter-spacing:.4px;padding:9px 0;box-shadow:0 10px 24px rgba(6,95,70,.25)}
.marqueeTrack{display:flex;gap:44px;width:max-content;white-space:nowrap;animation:scroll 22s linear infinite}
@keyframes scroll{to{transform:translateX(-50%)}}
.hero{position:relative;margin-top:16px;border-radius:32px;padding:clamp(26px,5vw,56px);overflow:hidden;background:radial-gradient(600px 340px at 85% 10%,#bbf7d0 0,transparent 60%),radial-gradient(500px 300px at 5% 95%,#fef9c3 0,transparent 55%),linear-gradient(135deg,#f0fdf4,#fff 55%,#ecfdf5);border:1px solid #d9f2e1;box-shadow:0 30px 70px rgba(6,80,50,.13);perspective:1100px}
.heroGrid{display:grid;grid-template-columns:1.05fr .95fr;gap:30px;align-items:center;position:relative;z-index:2}
.pill{display:inline-flex;gap:7px;align-items:center;background:#fff;border:1px solid #bbf7d0;color:#047857;font-weight:800;font-size:13px;padding:7px 13px;border-radius:999px;box-shadow:0 6px 16px rgba(6,80,50,.08)}
.hero h2{font-size:clamp(36px,6vw,64px);line-height:1.02;letter-spacing:-1.5px;margin:16px 0 12px}
.hero h2 em{font-style:normal;background:linear-gradient(92deg,#059669,#84cc16);-webkit-background-clip:text;background-clip:text;color:transparent}
.hero p{font-size:clamp(15px,2vw,18px);color:#3f5d4c;line-height:1.55;max-width:520px}
.heroCtas{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}
.ctaBig{font-size:16px;padding:15px 26px}
.trust{display:flex;gap:8px;flex-wrap:wrap;margin-top:22px}
.trust span{background:rgba(255,255,255,.85);border:1px solid #dcf2e3;padding:8px 12px;border-radius:12px;font-size:13px;font-weight:700;color:#14532d}
.scene{position:relative;height:380px;transform-style:preserve-3d;transition:transform .25s ease-out}
.orb{position:absolute;inset:38px 60px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fefce8,#bbf7d0 45%,#4ade80 78%,#16a34a);box-shadow:0 40px 70px rgba(22,163,74,.35),inset -18px -24px 44px rgba(6,95,70,.35),inset 14px 18px 34px #ffffffaa;display:grid;place-items:center;font-size:118px;animation:orbFloat 5s ease-in-out infinite}
@keyframes orbFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
.ring{position:absolute;inset:14px 30px;border:2px dashed #86efac;border-radius:50%;animation:spin 26s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.floatCard{position:absolute;display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.92);backdrop-filter:blur(8px);border:1px solid #dcf2e3;border-radius:18px;padding:11px 15px 11px 11px;box-shadow:0 20px 40px rgba(6,80,50,.18);font-weight:800;animation:floaty 4.4s ease-in-out infinite;transform:translateZ(70px)}
.floatCard small{display:block;color:#059669;font-weight:700}
.floatCard .ic{width:42px;height:42px;display:grid;place-items:center;font-size:24px;border-radius:13px;background:linear-gradient(145deg,#ecfdf5,#bbf7d0)}
.fc1{top:6px;left:-4px}.fc2{top:44%;right:-8px;animation-delay:-1.4s}.fc3{bottom:2px;left:12%;animation-delay:-2.6s}
@keyframes floaty{0%,100%{transform:translateY(0) translateZ(70px)}50%{transform:translateY(-13px) translateZ(70px)}}
.leaf{position:absolute;top:-30px;z-index:1;opacity:.75;animation:fall linear infinite;pointer-events:none}
@keyframes fall{0%{transform:translateY(-30px) rotate(0)}100%{transform:translateY(480px) rotate(340deg)}}
.journey{margin:26px 0 6px;background:#fff;border:1px solid #e2f2e7;border-radius:26px;padding:24px;box-shadow:0 18px 44px rgba(6,80,50,.07)}
.journey h3,.secTitle{font-size:clamp(22px,3.4vw,30px);letter-spacing:-.6px;margin:0 0 4px}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:18px}
.step{position:relative;text-align:center;padding:20px 10px 16px;border-radius:20px;background:linear-gradient(180deg,#f7fef9,#eefaf1);border:1px solid #e0f3e6;transition:transform .2s}
.step:hover{transform:translateY(-6px) rotate(-1deg)}
.step .ic{font-size:40px;display:block;animation:bob 3.6s ease-in-out infinite}
.step b{display:block;margin:8px 0 3px}.step span{font-size:13px;color:#52705e}
.step:not(:last-child):after{content:"➜";position:absolute;right:-15px;top:44%;color:#22c55e;font-weight:900;z-index:2}
.msg{margin:16px 0;background:linear-gradient(90deg,#fff7ed,#fefce8);border:1px solid #fed7aa;padding:13px 16px;border-radius:16px;font-weight:700;animation:slideIn .35s ease}
@keyframes slideIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1}}
.shopBar{display:flex;gap:9px;margin:24px 0 16px;flex-wrap:wrap;align-items:center}
.search{flex:1;min-width:210px;padding:14px 18px;border:2px solid #d7efde;border-radius:999px;font-size:15px;background:#fff;outline:none;transition:border .2s,box-shadow .2s}
.search:focus{border-color:#22c55e;box-shadow:0 0 0 5px #22c55e22}
.chip{background:#fff;color:#14532d;border:2px solid #d7efde;padding:10px 17px;border-radius:999px;cursor:pointer;font-weight:800;transition:all .18s}
.chip:hover{transform:translateY(-2px);border-color:#86efac}
.chip.on{background:linear-gradient(145deg,#059669,#16a34a);color:#fff;border-color:transparent;box-shadow:0 10px 22px rgba(5,150,105,.32);transform:scale(1.05)}
.chip small{opacity:.75;font-weight:700}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(238px,1fr));gap:18px;perspective:900px}
.card{position:relative;background:#fff;border:1px solid #e3f2e8;border-radius:24px;padding:15px;overflow:hidden;box-shadow:0 12px 30px rgba(6,80,50,.07);transition:transform .28s cubic-bezier(.2,.9,.3,1.4),box-shadow .28s;animation:rise .5s ease both}
.card:hover{transform:translateY(-9px) rotateX(4deg) rotateY(-4deg);box-shadow:0 30px 55px rgba(6,80,50,.18)}
.card:before{content:"";position:absolute;top:0;left:-80%;width:55%;height:100%;background:linear-gradient(105deg,transparent,rgba(255,255,255,.75),transparent);transform:skewX(-20deg);transition:left .65s;z-index:2;pointer-events:none}
.card:hover:before{left:130%}
@keyframes rise{from{opacity:0;transform:translateY(24px)}to{opacity:1}}
.cardImg{width:100%;height:168px;object-fit:cover;border-radius:17px}
.cardImgPh{height:168px;border-radius:17px;display:grid;place-items:center;font-size:64px;background:radial-gradient(circle at 50% 35%,#fefce8,#d9f99d 55%,#86efac)}
.card h3{margin:13px 0 4px;font-size:19px}.card p{color:#52705e;margin:4px 0;line-height:1.45}
.price{font-size:21px;font-weight:900;color:#065f46}.price s{color:#94a89b;font-size:15px}
.stockTag{display:inline-block;font-size:12px;font-weight:800;padding:3px 9px;border-radius:999px;background:#ecfdf5;color:#047857}
.stockTag.out{background:#fef2f2;color:#b91c1c}
.cardBtns{display:flex;gap:7px;flex-wrap:wrap;margin-top:12px}
.wish{background:#fff1f2;color:#e11d48;border:1px solid #fecdd3;box-shadow:none}
.empty{text-align:center;padding:56px 20px;background:linear-gradient(180deg,#fff,#f2fbf4);border:2px dashed #bbf7d0;border-radius:28px}
.empty .big{font-size:76px;display:block;animation:bob 3s ease-in-out infinite}
.skel{height:300px;border-radius:24px;background:linear-gradient(100deg,#eef7f0 40%,#fff 50%,#eef7f0 60%);background-size:200% 100%;animation:shimmer 1.3s infinite}
@keyframes shimmer{to{background-position:-200% 0}}
.panel{background:#fff;border:1px solid #e2f2e7;border-radius:26px;padding:26px;margin-top:22px;box-shadow:0 20px 48px rgba(6,80,50,.08);animation:rise .4s ease both}
.panel h2{margin-top:0;letter-spacing:-.5px}
.inp{width:100%;padding:13px 15px;margin:6px 0;border:2px solid #dcefe2;border-radius:14px;box-sizing:border-box;font-size:15px;outline:none;background:#fcfffc}
.inp:focus{border-color:#22c55e;box-shadow:0 0 0 4px #22c55e1f}
.rule{font-weight:700;padding:2px 0}
.drawerWrap{position:fixed;inset:0;z-index:80;background:rgba(8,35,22,.45);backdrop-filter:blur(3px);animation:fade .25s ease}
@keyframes fade{from{opacity:0}}
.drawer{position:absolute;top:0;right:0;height:100%;width:min(400px,92vw);background:#fff;padding:24px;overflow:auto;box-shadow:-24px 0 60px rgba(0,0,0,.22);animation:drawerIn .38s cubic-bezier(.2,.9,.3,1.15)}
@keyframes drawerIn{from{transform:translateX(105%)}to{transform:none}}
.progress{height:11px;background:#e7f5ec;border-radius:999px;overflow:hidden;margin:8px 0 16px}
.progress i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#84cc16,#059669);transition:width .5s cubic-bezier(.2,.9,.3,1.3)}
.cartLine{display:flex;justify-content:space-between;gap:10px;padding:12px 0;border-bottom:1px dashed #dcefe2}
.fly{position:fixed;z-index:90;font-size:30px;pointer-events:none;animation:flyTo .8s cubic-bezier(.3,-.2,.4,1) forwards}
@keyframes flyTo{0%{transform:translate(0,0) scale(1);opacity:1}100%{transform:translate(38vw,-46vh) scale(.25) rotate(40deg);opacity:.15}}
.botBtn{position:fixed;right:18px;bottom:22px;z-index:70;border-radius:999px;padding:15px 21px;font-size:15px;animation:bob 3.4s ease-in-out infinite}
.botPanel{position:fixed;right:18px;bottom:84px;z-index:70;width:340px;max-width:92vw;background:rgba(255,255,255,.97);border:1px solid #d9f2e1;border-radius:24px;padding:16px;box-shadow:0 30px 70px rgba(6,80,50,.28);animation:rise .35s cubic-bezier(.2,.9,.3,1.3)}
.botHead{display:flex;align-items:center;gap:9px;font-weight:900;font-size:17px}
.botHead .ic{width:38px;height:38px;display:grid;place-items:center;border-radius:12px;background:linear-gradient(145deg,#059669,#84cc16);font-size:20px}
.chatBox{max-height:270px;overflow:auto;padding:10px 2px}
.bubble{max-width:85%;padding:10px 13px;border-radius:17px;margin:7px 0;line-height:1.45;animation:rise .3s ease both}
.bubble.bot{background:#eefaf1;border-bottom-left-radius:5px}
.bubble.me{background:linear-gradient(145deg,#059669,#16a34a);color:#fff;margin-left:auto;border-bottom-right-radius:5px}
.quick{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}
.quick button{background:#f0fdf4;border:1px solid #bbf7d0;color:#047857;border-radius:999px;padding:6px 11px;font-weight:700;cursor:pointer;font-size:12.5px}
.bottomNav{display:none}
footer{margin-top:44px;text-align:center;color:#52705e;font-weight:600}
@media(max-width:820px){
.heroGrid{grid-template-columns:1fr}.scene{height:320px}.orb{inset:34px 44px;font-size:92px}
.steps{grid-template-columns:repeat(2,1fr)}.step:after{display:none}
.nav .btn{padding:9px 13px;font-size:13.5px}
.bottomNav{display:flex;position:fixed;left:12px;right:12px;bottom:12px;z-index:65;background:rgba(255,255,255,.92);backdrop-filter:blur(14px);border:1px solid #dff0e4;border-radius:22px;box-shadow:0 18px 44px rgba(6,80,50,.22);padding:8px;justify-content:space-around}
.bottomNav button{flex:1;background:none;border:0;font-weight:800;color:#52705e;font-size:12px;padding:7px 2px;border-radius:15px;cursor:pointer}
.bottomNav button span{display:block;font-size:21px}
.bottomNav button.on{background:#ecfdf5;color:#047857}
.botBtn{bottom:92px}.botPanel{bottom:152px}
.emd{padding-bottom:110px}
}
@media(prefers-reduced-motion:reduce){.emd *, .botBtn,.botPanel{animation:none!important;transition:none!important}}
`;
export default function Page() {
  const [products, setProducts] = useState<any[]>([]), [settings, setSettings] = useState<any>({}), [me, setMe] = useState<any>(null), [setupNeeded, setSetupNeeded] = useState(false);
  const [q, setQ] = useState(""), [cat, setCat] = useState("All"), [cart, setCart] = useState<any[]>([]), [wish, setWish] = useState<number[]>([]);
  const [view, setView] = useState("shop"), [msg, setMsg] = useState(""), [order, setOrder] = useState<any>(null), [qr, setQr] = useState(""), [upiUri, setUpiUri] = useState("");
  const [form, setForm] = useState<any>({}), [admin, setAdmin] = useState<any>(null), [bot, setBot] = useState(false), [chat, setChat] = useState<any[]>([{ from: "bot", text: "Vanakkam! Naan EMD AI. Products, delivery, COD, UPI pathi kelunga." }]), [chatIn, setChatIn] = useState("");
  const [loading, setLoading] = useState(true), [cartOpen, setCartOpen] = useState(false), [addedId, setAddedId] = useState<any>(null), [fly, setFly] = useState<any>(null), [tilt, setTilt] = useState({ x: 0, y: 0 });
  const token = typeof window !== "undefined" ? localStorage.getItem("emd_token") || "" : "";
  const adminToken = typeof window !== "undefined" ? localStorage.getItem("emd_admin") || "" : "";
  const load = async () => { try { const j = await api({ action: "state", token }); setProducts(j.products); setSettings(j.settings); setMe(j.me); setSetupNeeded(j.adminSetupNeeded); } catch (e: any) { setMsg(e.message); } setLoading(false); };
  useEffect(() => { load(); const cid = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID; if (cid) { const s = document.createElement("script"); s.src = "https://accounts.google.com/gsi/client"; s.async = true; s.onload = () => { (window as any).google?.accounts.id.initialize({ client_id: cid, callback: async (r: any) => { try { const j = await api({ action: "google", credential: r.credential }); localStorage.setItem("emd_token", j.token); setMe(j.me); setView("shop"); } catch (e: any) { setMsg(e.message); } } }); const el = document.getElementById("gbtn"); if (el) (window as any).google.accounts.id.renderButton(el, { theme: "outline", size: "large", text: "continue_with" }); }; document.body.appendChild(s); } }, [view]);
  const cats = ["All", ...Array.from(new Set(products.map(p => p.category).filter(Boolean)))];
  const list = products.filter(p => (cat === "All" || p.category === cat) && (p.name + p.description).toLowerCase().includes(q.toLowerCase()));
  const subtotal = cart.reduce((s, i) => s + Math.round(i.price * i.pack) * i.qty, 0);
  const delivery = subtotal >= +(settings.freeAbove || 499) || subtotal === 0 ? 0 : +(settings.delivery || 49);
  const add = (p: any, pack = 1) => { setCart(c => { const f = c.find(i => i.id === p.id && i.pack === pack); return f ? c.map(i => i === f ? { ...i, qty: i.qty + 1 } : i) : [...c, { id: p.id, name: p.name, price: p.price, pack, qty: 1 }]; }); setAddedId(p.id + "-" + pack); setFly(Date.now()); setTimeout(() => setAddedId(null), 1400); setTimeout(() => setFly(null), 850); };
  const pw = form.password || ""; const rules = [["8-64 characters", pw.length >= 8 && pw.length <= 64], ["Uppercase", /[A-Z]/.test(pw)], ["Lowercase", /[a-z]/.test(pw)], ["Number", /[0-9]/.test(pw)], ["Special character", /[^A-Za-z0-9]/.test(pw)]];
  const doAuth = async (action: string) => { try { const j = await api({ action, ...form }); localStorage.setItem("emd_token", j.token); setMe(j.me); setView("shop"); setMsg("Welcome " + j.me.name); } catch (e: any) { setMsg(e.message); } };
  const checkout = async () => { try { const j = await api({ action: "placeOrder", items: cart, name: form.name || me?.name, phone: form.phone, email: form.email || me?.email, address: form.address, payment: form.payment || "cod" }); setOrder(j.order); setQr(j.qr); setUpiUri(j.upiUri); setCart([]); setView("done"); load(); } catch (e: any) { setMsg(e.message); } };
  const loadAdmin = async () => { try { setAdmin(await api({ action: "adminData", adminToken })); } catch (e: any) { setMsg(e.message); } };
  const adminAct = async (b: any) => { try { await api({ ...b, adminToken }); loadAdmin(); load(); } catch (e: any) { setMsg(e.message); } };
  const askBot = (preset?: string) => { const raw = preset ?? chatIn; const t = raw.toLowerCase(); let a = "Products, vilai, delivery, COD, UPI pathi kelunga bro."; const hit = products.find(p => t.includes(p.name.toLowerCase().split(" ")[0])); if (!products.length) a = "Fresh harvest coming soon. Products innum add pannala."; else if (hit) a = `${hit.name}: ${inr(hit.price)}, stock ${hit.stock} packs.`; else if (t.includes("delivery") || t.includes("eppo")) a = `Chennai delivery ${inr(+(settings.delivery || 49))}, ${inr(+(settings.freeAbove || 499))} mela free.`; else if (t.includes("cod") || t.includes("cash")) a = "COD irukku bro. Delivery apo cash kudunga."; else if (t.includes("upi")) a = settings.upiId ? "UPI QR checkout-la varum, exact amount pay panni UTR enter pannunga." : "UPI innum setup pannala, COD use pannunga."; else if (t.includes("vilai") || t.includes("price")) a = products.map(p => `${p.name} ${inr(p.price)}`).join(", "); setChat(c => [...c, { from: "me", text: raw }, { from: "bot", text: a }]); setChatIn(""); };
  const btn = "btn", inp = "inp";
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const freeAbove = +(settings.freeAbove || 499);
  const leaves = [ ["6%", 17, 0, 11], ["18%", 13, 2.4, 13], ["47%", 19, 1.2, 10], ["68%", 14, 3.6, 12], ["84%", 18, .7, 11], ["94%", 12, 2.9, 14] ] as any[];
  const ticker = ["🌱 Harvested fresh in Chennai", "🚚 Free delivery above " + inr(freeAbove), "💵 Cash on delivery", "📱 Direct UPI QR — zero commission", "🥗 Seed to your plate", "🤖 EMD AI help anytime"];
  return <main className="emd">
    <style>{CSS}</style>
    <header className="top">
      <div className="logo"><span className="logoMark">🌱</span><span>Emerald Microgreen<small>FRESH · CHENNAI</small></span></div>
      <nav className="nav">
        <button className={btn + (view === "shop" ? "" : " btnGhost")} onClick={() => setView("shop")}>🥗 Shop</button>
        <button className={btn + (view === "track" ? "" : " btnGhost")} onClick={() => setView("track")}>📦 Track order</button>
        <button className={btn + " cartBtn"} onClick={() => setCartOpen(true)}>🛒 Cart{cartCount > 0 && <span key={cartCount} className="badge">{cartCount}</span>}</button>
        {me ? <button className={btn + " btnGhost"} onClick={async () => { await api({ action: "logout", token }); localStorage.removeItem("emd_token"); setMe(null); }}>{me.name} · Sign out</button> : <button className={btn + " btnGhost"} onClick={() => setView("auth")}>Sign in</button>}
        <button className={btn + " btnDark"} onClick={() => { setView("admin"); if (adminToken) loadAdmin(); }}>Admin panel</button>
      </nav>
    </header>
    <div className="marquee"><div className="marqueeTrack">{[...ticker, ...ticker].map((t, i) => <span key={i}>{t}</span>)}</div></div>
    <section className="hero" onMouseMove={e => { const r = (e.currentTarget as HTMLElement).getBoundingClientRect(); setTilt({ x: (e.clientX - r.left) / r.width - .5, y: (e.clientY - r.top) / r.height - .5 }); }} onMouseLeave={() => setTilt({ x: 0, y: 0 })}>
      {leaves.map(([l, s, d, dur]: any, i: number) => <span key={i} className="leaf" style={{ left: l, fontSize: s, animationDelay: d + "s", animationDuration: dur + "s" }}>🍃</span>)}
      <div className="heroGrid">
        <div>
          <span className="pill">🌿 Grown fresh · Harvested to order</span>
          <h2>Fresh microgreens,<br /><em>seed to your plate</em> 🌱</h2>
          <p>Chennai delivery · Cash on delivery · Direct UPI QR · Free delivery above {inr(freeAbove)}. Small leaves, big nutrition — cut fresh, packed fresh, delivered fresh.</p>
          <div className="heroCtas">
            <button className={btn + " ctaBig"} onClick={() => { setView("shop"); document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }); }}>🥗 Shop fresh greens</button>
            <button className={btn + " btnGhost ctaBig"} onClick={() => setBot(true)}>🤖 Ask EMD AI</button>
          </div>
          <div className="trust"><span>🚚 Chennai delivery</span><span>💵 COD available</span><span>📱 UPI QR</span><span>🌱 No stale stock</span></div>
        </div>
        <div className="scene" style={{ transform: `rotateY(${tilt.x * 14}deg) rotateX(${-tilt.y * 12}deg)` }}>
          <div className="ring"></div>
          <div className="orb">🌱</div>
          <div className="floatCard fc1"><span className="ic">🌶️</span><span>Radish<small>spicy crunch</small></span></div>
          <div className="floatCard fc2"><span className="ic">🌿</span><span>Cumin leaves<small>aromatic fresh</small></span></div>
          <div className="floatCard fc3"><span className="ic">🌻</span><span>Sunflower<small>nutty &amp; crisp</small></span></div>
        </div>
      </div>
    </section>
    {msg && <p className="msg">{msg}</p>}
    {view === "shop" && <>
      <section className="journey">
        <h3>🌱 Seed to your plate</h3>
        <div className="steps">
          <div className="step"><span className="ic">🌰</span><b>Seed</b><span>Quality seeds, sown fresh</span></div>
          <div className="step"><span className="ic">🌱</span><b>Grow</b><span>Grown with care in Chennai</span></div>
          <div className="step"><span className="ic">✂️</span><b>Harvest</b><span>Cut only when you order</span></div>
          <div className="step"><span className="ic">🥗</span><b>Your plate</b><span>Delivered fresh to your door</span></div>
        </div>
      </section>
      <div id="shop" className="shopBar">
        <input className="search" placeholder="🔍 Search microgreens…" value={q} onChange={e => setQ(e.target.value)} />
        {cats.map(c => <button key={c} className={"chip" + (cat === c ? " on" : "")} onClick={() => setCat(c)}>{c} <small>{c === "All" ? products.length : products.filter(p => p.category === c).length}</small></button>)}
      </div>
      {loading ? <div className="grid">{[1, 2, 3].map(i => <div key={i} className="skel"></div>)}</div>
        : !list.length ? <div className="empty"><span className="big">🌱</span><h3 className="secTitle">Our shelves are being planted</h3><p style={{ color: "#52705e" }}>Fresh harvest coming soon — real products, prices and stock will appear here shortly. EMD AI kitta kelunga, illa konjam wait pannunga bro 🌿</p><button className={btn} onClick={() => setBot(true)}>🤖 Ask EMD AI</button></div>
        : <div className="grid">{list.map((p, idx) => <article key={p.id} className="card" style={{ animationDelay: (idx % 8) * 0.06 + "s" }}>
          {p.image ? <img src={p.image} alt={p.name} className="cardImg" /> : <div className="cardImgPh">🌱</div>}
          <h3>{p.name}</h3><p>{p.description}</p>
          <p><span className="price">{inr(p.price)}</span> {p.mrp > p.price && <s>{inr(p.mrp)}</s>} <span className={"stockTag" + (p.stock ? "" : " out")}>{p.stock ? "In stock · " + p.stock : "Sold out"}</span></p>
          <div className="cardBtns">
            <button className={btn} disabled={!p.stock} onClick={() => add(p, 1)}>{addedId === p.id + "-1" ? "Added! ✅" : "Add 100g"}</button>
            <button className={btn + " btnGhost"} disabled={!p.stock} onClick={() => add(p, 1.8)}>{addedId === p.id + "-1.8" ? "Added! ✅" : "250g " + inr(p.price * 1.8)}</button>
            <button className={btn + " wish"} aria-label="Wishlist" onClick={() => setWish(w => w.includes(p.id) ? w.filter(x => x !== p.id) : [...w, p.id])}>{wish.includes(p.id) ? "♥" : "♡"}</button>
          </div></article>)}</div>}
    </>}
    {view === "cart" && <section className="panel"><h2>🛒 Cart &amp; checkout</h2>
      {!cart.length && <p>Cart empty bro 🌱 Shop-la fresh greens add pannunga.</p>}
      {cart.map((i, x) => <div key={x} className="cartLine"><span>{i.name} ({i.pack === 1 ? "100g" : "250g"}) × {i.qty}</span><span><b>{inr(i.price * i.pack * i.qty)}</b> <button className="chip" onClick={() => setCart(cart.filter((_, y) => y !== x))}>Remove</button></span></div>)}
      <p>Subtotal {inr(subtotal)} · Delivery {delivery ? inr(delivery) : "FREE"} · <b>Total {inr(subtotal + delivery)}</b></p>
      <div className="progress"><i style={{ width: Math.min(100, subtotal / freeAbove * 100) + "%" }}></i></div>
      <p style={{ marginTop: -8, color: "#047857", fontWeight: 700 }}>{subtotal >= freeAbove ? "🎉 Free delivery unlocked!" : `Add ${inr(freeAbove - subtotal)} more for FREE delivery`}</p>
      <input className={inp} placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} /><input className={inp} placeholder="Mobile number" onChange={e => setForm({ ...form, phone: e.target.value })} /><input className={inp} placeholder="Email (optional)" onChange={e => setForm({ ...form, email: e.target.value })} /><textarea className={inp} placeholder="Chennai delivery address" onChange={e => setForm({ ...form, address: e.target.value })} />
      <label><input type="radio" name="pay" defaultChecked onChange={() => setForm({ ...form, payment: "cod" })} /> 💵 Cash on delivery</label>{" "}
      <label><input type="radio" name="pay" disabled={!settings.upiId} onChange={() => setForm({ ...form, payment: "upi" })} /> 📱 Pay via UPI QR {settings.upiId ? "" : "(setup pending)"}</label>{" "}
      {settings.paymentLink && <a href={settings.paymentLink} target="_blank">Pay online (UPI/card)</a>}
      <br /><button className={btn + " ctaBig"} style={{ marginTop: 14 }} onClick={checkout}>Place order 🚚</button></section>}
    {view === "done" && order && <section className="panel" style={{ textAlign: "center" }}><h2>Order placed 🎉</h2><p>Order code <b>{order.code}</b> · Total {inr(order.total)} · {order.payment_status}</p>
      {qr && <><img src={qr} alt="UPI QR" width={280} style={{ borderRadius: 18, border: "1px solid #e2f2e7" }} /><p><a href={upiUri}>Open UPI app</a> — exact amount pay pannunga.</p><input className={inp} placeholder="UTR / Transaction ID" onChange={e => setForm({ ...form, utr: e.target.value })} /><button className={btn} onClick={async () => { const j = await api({ action: "submitUtr", code: order.code, phone: order.phone, utr: form.utr || "" }); setMsg(j.message); }}>{form.utr ? "Submit UTR" : "I paid, add UTR later"}</button></>}</section>}
    {view === "track" && <section className="panel" style={{ maxWidth: 560, margin: "22px auto 0" }}><h2>📦 Track order</h2><input className={inp} placeholder="Order code" onChange={e => setForm({ ...form, code: e.target.value })} /><input className={inp} placeholder="Mobile number" onChange={e => setForm({ ...form, phone: e.target.value })} />
      <button className={btn} onClick={async () => { try { const j = await api({ action: "track", code: form.code, phone: form.phone }); setOrder(j.order); setMsg(`${j.order.code}: ${j.order.status}, ${j.order.payment_status}, ${inr(j.order.total)}`); } catch (e: any) { setMsg(e.message); } }}>Track</button>
      {order && <><input className={inp} placeholder="Add UTR later" onChange={e => setForm({ ...form, utr: e.target.value })} /><button className={btn} onClick={async () => { const j = await api({ action: "submitUtr", code: form.code, phone: form.phone, utr: form.utr }); setMsg(j.message); }}>Submit UTR</button></>}</section>}
    {view === "auth" && <section className="panel" style={{ maxWidth: 460, margin: "22px auto 0" }}><h2>👋 Create account / Sign in</h2><input className={inp} placeholder="Name (new account)" onChange={e => setForm({ ...form, name: e.target.value })} /><input className={inp} placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} /><input className={inp} type="password" placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} />
      {rules.map(([r, ok]: any) => <div key={r} className="rule" style={{ color: ok ? "#059669" : "#8aa393" }}>{ok ? "✓" : "○"} {r}</div>)}
      <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}><button className={btn} onClick={() => doAuth("register")}>Create account</button><button className={btn + " btnGhost"} onClick={() => doAuth("login")}>Sign in</button></div>
      <p style={{ textAlign: "center", color: "#8aa393", fontWeight: 700 }}>— or —</p><div id="gbtn" style={{ display: "flex", justifyContent: "center", minHeight: 44 }}></div>{!process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID && <p>Continue with Google: set NEXT_PUBLIC_GOOGLE_CLIENT_ID in Vercel env.</p>}</section>}
    {view === "admin" && <section className="panel"><h2>🛠️ Admin panel</h2>{!admin ? <div style={{ maxWidth: 460 }}>
      {setupNeeded ? <><h3>Set up your admin account</h3><p>First time: enter the one-time setup code from Vercel env ADMIN_SETUP_CODE, then create username/password. Setup closes permanently.</p><input className={inp} placeholder="One-time setup code" onChange={e => setForm({ ...form, code: e.target.value })} /></> : <h3>Admin login</h3>}
      <input className={inp} placeholder="Username" onChange={e => setForm({ ...form, username: e.target.value })} /><input className={inp} type="password" placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} />
      {setupNeeded && rules.map(([r, ok]: any) => <div key={r} className="rule" style={{ color: ok ? "#059669" : "#8aa393" }}>{ok ? "✓" : "○"} {r}</div>)}
      <button className={btn} style={{ marginTop: 12 }} onClick={async () => { try { const j = await api({ action: setupNeeded ? "adminSetup" : "adminLogin", ...form }); localStorage.setItem("emd_admin", j.adminToken); setSetupNeeded(false); setTimeout(loadAdmin, 300); } catch (e: any) { setMsg(e.message); } }}>{setupNeeded ? "Create admin account" : "Login"}</button></div>
      : <Admin admin={admin} btn={btn} inp={inp} act={adminAct} reload={loadAdmin} />}</section>}
    {fly && <span key={fly} className="fly" style={{ left: "45vw", top: "62vh" }}>🌱</span>}
    {cartOpen && <div className="drawerWrap" onClick={() => setCartOpen(false)}>
      <aside className="drawer" onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><h2 style={{ margin: 0 }}>🛒 Your cart</h2><button className="chip" onClick={() => setCartOpen(false)}>✕ Close</button></div>
        <p style={{ color: "#047857", fontWeight: 800 }}>{subtotal >= freeAbove ? "🎉 Free delivery unlocked!" : cart.length ? `Add ${inr(freeAbove - subtotal)} more for FREE delivery` : "Fresh greens add pannunga 🌱"}</p>
        <div className="progress"><i style={{ width: Math.min(100, subtotal / freeAbove * 100) + "%" }}></i></div>
        {!cart.length && <p style={{ textAlign: "center", fontSize: 44 }}>🧺</p>}
        {cart.map((i, x) => <div key={x} className="cartLine"><span>🌱 {i.name}<br /><small style={{ color: "#52705e" }}>{i.pack === 1 ? "100g" : "250g"} × {i.qty}</small></span><span><b>{inr(i.price * i.pack * i.qty)}</b><br /><button className="chip" onClick={() => setCart(cart.filter((_, y) => y !== x))}>Remove</button></span></div>)}
        {!!cart.length && <><p>Subtotal {inr(subtotal)} · Delivery {delivery ? inr(delivery) : "FREE"}<br /><b style={{ fontSize: 19 }}>Total {inr(subtotal + delivery)}</b></p>
        <button className={btn + " ctaBig"} style={{ width: "100%" }} onClick={() => { setCartOpen(false); setView("cart"); }}>Checkout 🚚</button></>}
      </aside>
    </div>}
    <button className={btn + " botBtn"} onClick={() => setBot(!bot)}>🤖 EMD AI</button>
    {bot && <div className="botPanel">
      <div className="botHead"><span className="ic">🤖</span> EMD AI <span style={{ marginLeft: "auto", fontSize: 12, color: "#059669" }}>● online</span></div>
      <div className="chatBox">{chat.map((c, i) => <div key={i} className={"bubble " + c.from}>{c.text}</div>)}</div>
      <div className="quick">
        <button onClick={() => askBot("What's available today? vilai")}>🥗 What's available?</button>
        <button onClick={() => askBot("delivery eppo varum?")}>🚚 Delivery</button>
        <button onClick={() => askBot("COD irukka?")}>💵 COD</button>
        <button onClick={() => askBot("UPI irukka?")}>📱 UPI</button>
      </div>
      <div style={{ display: "flex", gap: 6 }}><input className={inp} value={chatIn} onChange={e => setChatIn(e.target.value)} onKeyDown={e => e.key === "Enter" && askBot()} placeholder="delivery eppo varum?" /><button className={btn} onClick={() => askBot()}>Send</button></div>
    </div>}
    <nav className="bottomNav">
      <button className={view === "shop" ? "on" : ""} onClick={() => setView("shop")}><span>🥗</span>Shop</button>
      <button className={view === "track" ? "on" : ""} onClick={() => setView("track")}><span>📦</span>Track</button>
      <button onClick={() => setCartOpen(true)}><span>🛒</span>Cart{cartCount ? " (" + cartCount + ")" : ""}</button>
      <button className={view === "auth" ? "on" : ""} onClick={() => setView(me ? "shop" : "auth")}><span>👤</span>{me ? me.name.split(" ")[0] : "Sign in"}</button>
    </nav>
    <footer>🌱 Emerald Microgreen Private Limited · Chennai · COD available<br /><small>Seed to your plate — fresh every day</small></footer>
  </main>;
}
function Admin({ admin, btn, inp, act, reload }: any) {
  const [p, setP] = useState<any>({ name: "", category: "Microgreens", description: "", price: "", mrp: "", stock: "", live: true });
  const [s, setS] = useState<any>(admin.settings || {});
  const photo = (f: File) => { const img = new Image(); img.onload = () => { const c = document.createElement("canvas"); const scale = Math.min(1, 1600 / Math.max(img.width, img.height)); c.width = img.width * scale; c.height = img.height * scale; c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height); setP({ ...p, image: c.toDataURL("image/jpeg", 0.85) }); }; img.src = URL.createObjectURL(f); };
  return <div><p>Products {admin.products.length} · Orders {admin.orders.length} · Order value ₹{admin.orders.reduce((a: number, o: any) => a + o.total, 0)}</p>
    <h3>{p.id ? "Edit" : "Add"} product</h3>{["name", "category", "description", "price", "mrp", "stock"].map(k => <input key={k} className={inp} placeholder={k} value={p[k] || ""} onChange={e => setP({ ...p, [k]: e.target.value })} />)}
    <input type="file" accept="image/*" onChange={e => e.target.files && photo(e.target.files[0])} />{p.image && <img src={p.image} width={120} alt="" />}<br />
    <button className={btn} onClick={() => act({ action: "productSave", product: p })}>Save product</button>
    {admin.products.map((x: any) => <p key={x.id}>{x.name} ₹{x.price} stock {x.stock} {x.live ? "Live" : "Hidden"} <button onClick={() => setP(x)}>Edit</button> <button onClick={() => act({ action: "productSave", product: { ...x, live: !x.live } })}>{x.live ? "Hide" : "Show"}</button> <button onClick={() => confirm("Delete?") && act({ action: "productDelete", id: x.id })}>Delete</button></p>)}
    <h3>Orders</h3>{admin.orders.map((o: any) => <div key={o.id} style={{ border: "1px solid #e5eee8", padding: 12, borderRadius: 12, margin: 8 }}><b>{o.code}</b> {o.customer_name} {o.phone} · ₹{o.total} · {o.status} · {o.payment_status} {o.utr ? "UTR " + o.utr : o.payment === "upi" ? "UTR not submitted" : ""}<br />{o.address}<br />
      <a href={"tel:" + o.phone}>Call</a>{" "}<a href={"https://wa.me/91" + o.phone} target="_blank">WhatsApp</a>{" "}
      {["harvesting", "out for delivery", "delivered", "cancelled"].map(st => <button key={st} onClick={() => act({ action: "orderUpdate", id: o.id, status: st })}>{st}</button>)}
      <button onClick={() => act({ action: "orderUpdate", id: o.id, paymentStatus: o.utr ? "Paid via UPI" : "Paid via UPI - verified without UTR" })}>Mark paid</button>
      <button onClick={() => act({ action: "orderUpdate", id: o.id, paymentStatus: "Payment not received" })}>Payment not received</button></div>)}
    <h3>Settings</h3>{[["delivery", "Delivery charge ₹"], ["freeAbove", "Free delivery above ₹"], ["upiId", "UPI ID (e.g. emerald@okhdfcbank)"], ["payee", "Payee name"], ["paymentLink", "Online payment link (Razorpay)"]].map(([k, label]) => <input key={k} className={inp} placeholder={label} value={s[k] || ""} onChange={e => setS({ ...s, [k]: e.target.value })} />)}
    <button className={btn} onClick={() => act({ action: "settingsSave", settings: s })}>Save settings</button>
    <h3>Handover & testing</h3><p>Admin account is preserved. Type CLEAR:</p><Clear act={act} inp={inp} btn={btn} />
    <button className={btn} onClick={() => { localStorage.removeItem("emd_admin"); location.reload(); }}>Admin logout</button></div>;
}
function Clear({ act, inp, btn }: any) { const [c, setC] = useState(""); return <div><input className={inp} value={c} onChange={e => setC(e.target.value)} placeholder="CLEAR" />{["orders", "products", "all"].map(w => <button key={w} className={btn} style={{ marginRight: 6 }} onClick={() => act({ action: "clear", what: w, confirm: c })}>Clear {w}</button>)}</div>; }
