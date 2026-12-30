"use client";
import { useEffect, useState } from "react";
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

.pageHead{margin:26px 0 6px;animation:rise .4s ease both}
.pageHead h1{font-size:clamp(28px,4.5vw,40px);letter-spacing:-1px;margin:6px 0 4px}
.pageHead p{color:#52705e;margin:0}
.backLink{background:none;border:0;color:#047857;font-weight:800;cursor:pointer;padding:0;font-size:14.5px}
.backLink:hover{text-decoration:underline}
.centerCard{max-width:470px;margin:34px auto 0;background:#fff;border:1px solid #e2f2e7;border-radius:28px;padding:30px;box-shadow:0 30px 70px rgba(6,80,50,.14);animation:rise .45s cubic-bezier(.2,.9,.3,1.25) both}
.centerCard h2{margin:0 0 4px;font-size:26px;letter-spacing:-.5px}
.field{margin:13px 0}
.field label{display:block;font-weight:800;font-size:13.5px;color:#14532d;margin-bottom:5px}
.field small{color:#7d9687;font-weight:600}
.field .inp{margin:0}
.tabs{display:flex;background:#eefaf1;border:1px solid #d9f2e1;border-radius:999px;padding:5px;margin:18px 0 8px}
.tabs button{flex:1;border:0;background:none;padding:11px;border-radius:999px;font-weight:800;color:#52705e;cursor:pointer;transition:all .2s}
.tabs button.on{background:linear-gradient(145deg,#059669,#16a34a);color:#fff;box-shadow:0 8px 18px rgba(5,150,105,.3)}
.orDiv{display:flex;align-items:center;gap:12px;color:#8aa393;font-weight:800;margin:18px 0 12px}
.orDiv:before,.orDiv:after{content:"";flex:1;height:1px;background:#dcefe2}
.wide{width:100%}
.headSearch{flex:1;min-width:170px;max-width:420px;padding:11px 16px;border:2px solid #d7efde;border-radius:999px;font-size:14.5px;outline:none;background:#fff}
.headSearch:focus{border-color:#22c55e;box-shadow:0 0 0 4px #22c55e1f}
.disc{position:absolute;top:26px;left:26px;z-index:3;background:linear-gradient(145deg,#f59e0b,#ea580c);color:#fff;font-weight:900;font-size:12.5px;padding:5px 10px;border-radius:999px;box-shadow:0 8px 18px rgba(234,88,12,.4)}
.fresh{display:inline-flex;gap:4px;align-items:center;background:#fefce8;border:1px solid #fde68a;color:#92400e;font-size:12px;font-weight:800;padding:3px 9px;border-radius:999px}
.packTog{display:flex;background:#eefaf1;border:1px solid #d9f2e1;border-radius:999px;padding:4px;margin:12px 0 4px}
.packTog button{flex:1;border:0;background:none;padding:8px 4px;border-radius:999px;font-weight:800;color:#52705e;cursor:pointer;font-size:13px}
.packTog button.on{background:#fff;color:#047857;box-shadow:0 4px 12px rgba(6,80,50,.14)}
.modalWrap{position:fixed;inset:0;z-index:85;background:rgba(8,35,22,.5);backdrop-filter:blur(4px);display:grid;place-items:center;padding:16px;animation:fade .25s ease}
.modal{background:#fff;border-radius:28px;max-width:760px;width:100%;max-height:92vh;overflow:auto;padding:24px;display:grid;grid-template-columns:1fr 1fr;gap:22px;animation:rise .35s cubic-bezier(.2,.9,.3,1.25) both;position:relative}
.modal img,.modal .cardImgPh{width:100%;height:100%;min-height:280px;object-fit:cover;border-radius:20px}
.qtyCtl{display:inline-flex;align-items:center;gap:4px;background:#eefaf1;border:1px solid #d9f2e1;border-radius:999px;padding:3px}
.qtyCtl button{width:30px;height:30px;border-radius:50%;border:0;background:#fff;font-weight:900;color:#047857;cursor:pointer;box-shadow:0 3px 8px rgba(6,80,50,.12)}
.qtyCtl b{min-width:26px;text-align:center}
.checkoutGrid{display:grid;grid-template-columns:1.55fr 1fr;gap:20px;align-items:start;margin-top:18px}
.summaryCard{position:sticky;top:96px;background:#fff;border:1px solid #e2f2e7;border-radius:24px;padding:22px;box-shadow:0 20px 48px rgba(6,80,50,.1)}
.summaryCard .row{display:flex;justify-content:space-between;padding:7px 0;color:#3f5d4c;font-weight:600}
.summaryCard .tot{border-top:2px dashed #dcefe2;margin-top:8px;padding-top:13px;font-size:19px;font-weight:900;color:#0d2b1d}
.payCards{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:8px 0}
.payCard{border:2px solid #dcefe2;border-radius:18px;padding:16px;cursor:pointer;background:#fcfffc;transition:all .18s;font-weight:700}
.payCard small{display:block;color:#7d9687;font-weight:600;margin-top:3px}
.payCard.on{border-color:#059669;background:#f0fdf4;box-shadow:0 10px 24px rgba(5,150,105,.16)}
.payCard.off{opacity:.5;cursor:not-allowed}
.successCode{font-size:clamp(30px,6vw,46px);font-weight:900;letter-spacing:2px;color:#047857;background:#f0fdf4;border:2px dashed #86efac;border-radius:18px;padding:16px;margin:16px 0}
.timeline{display:flex;justify-content:space-between;margin:26px 4px 8px;position:relative}
.timeline:before{content:"";position:absolute;top:17px;left:12%;right:12%;height:4px;background:#e2f2e7;border-radius:99px}
.tlStep{position:relative;text-align:center;flex:1;font-size:12.5px;font-weight:800;color:#8aa393}
.tlStep .dot{width:36px;height:36px;margin:0 auto 7px;display:grid;place-items:center;border-radius:50%;background:#fff;border:3px solid #dcefe2;font-size:16px;position:relative;z-index:1}
.tlStep.done{color:#047857}.tlStep.done .dot{background:linear-gradient(145deg,#059669,#16a34a);border-color:#059669;color:#fff;box-shadow:0 8px 18px rgba(5,150,105,.35)}
.adminShell{display:grid;grid-template-columns:230px 1fr;gap:20px;align-items:start;margin-top:18px}
.sideBar{position:sticky;top:96px;background:linear-gradient(180deg,#0c2e1f,#123524);border-radius:24px;padding:16px;color:#d1fae5;box-shadow:0 24px 50px rgba(6,40,25,.35)}
.sideBar h3{margin:4px 8px 14px;color:#fff;font-size:16px}
.sideBar button{display:flex;gap:10px;align-items:center;width:100%;text-align:left;background:none;border:0;color:#a7d7bb;font-weight:800;padding:12px 13px;border-radius:14px;cursor:pointer;margin:3px 0;transition:all .18s}
.sideBar button:hover{background:rgba(255,255,255,.08);color:#fff}
.sideBar button.on{background:linear-gradient(145deg,#059669,#16a34a);color:#fff;box-shadow:0 10px 22px rgba(5,150,105,.4)}
.sideBar .cnt{margin-left:auto;background:rgba(255,255,255,.16);padding:1px 8px;border-radius:99px;font-size:12px}
.statGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px}
.stat{background:#fff;border:1px solid #e2f2e7;border-radius:22px;padding:20px;box-shadow:0 14px 34px rgba(6,80,50,.07);animation:rise .45s ease both}
.stat .ic{font-size:30px}.stat b{display:block;font-size:30px;letter-spacing:-.5px;margin:6px 0 2px}.stat span{color:#52705e;font-weight:700;font-size:13.5px}
.adminCard{background:#fff;border:1px solid #e2f2e7;border-radius:24px;padding:24px;box-shadow:0 16px 40px rgba(6,80,50,.07);animation:rise .4s ease both}
.adminCard h3{margin:0 0 4px;font-size:20px}.adminCard .sub{color:#7d9687;font-weight:600;margin:0 0 8px}
.formGrid{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}
.formGrid .full{grid-column:1/-1}
.dropBox{border:2px dashed #a7e8bd;background:#f7fef9;border-radius:18px;padding:20px;text-align:center;cursor:pointer;transition:all .18s;font-weight:700;color:#047857}
.dropBox:hover,.dropBox.drag{border-color:#059669;background:#ecfdf5;transform:scale(1.01)}
.dropBox img{max-width:170px;border-radius:14px;display:block;margin:0 auto 8px}
.prodRow{display:flex;gap:15px;align-items:center;background:#fff;border:1px solid #e3f2e8;border-radius:20px;padding:14px;margin:12px 0;box-shadow:0 10px 26px rgba(6,80,50,.06);flex-wrap:wrap;animation:rise .4s ease both}
.prodRow img,.prodRow .ph{width:74px;height:74px;border-radius:16px;object-fit:cover;background:radial-gradient(circle at 50% 35%,#fefce8,#d9f99d 55%,#86efac);display:grid;place-items:center;font-size:34px}
.prodRow .grow{flex:1;min-width:170px}.prodRow h4{margin:0 0 3px;font-size:17px}.prodRow p{margin:2px 0;color:#52705e}
.pillLive{background:#ecfdf5;color:#047857}.pillHidden{background:#f3f4f6;color:#6b7280}.pillLow{background:#fff7ed;color:#c2410c}.pillOut{background:#fef2f2;color:#b91c1c}
.tag{display:inline-block;font-size:12px;font-weight:800;padding:3px 10px;border-radius:999px}
.smallBtn{padding:8px 14px;font-size:13.5px}
.btnDanger{background:linear-gradient(145deg,#dc2626,#b91c1c);box-shadow:0 8px 20px rgba(220,38,38,.28)}
.orderCard{background:#fff;border:1px solid #e3f2e8;border-radius:22px;padding:20px;margin:14px 0;box-shadow:0 12px 30px rgba(6,80,50,.07);animation:rise .4s ease both}
.orderTop{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center}
.stHarv{background:#fff7ed;color:#c2410c}.stOut{background:#eff6ff;color:#1d4ed8}.stDel{background:#ecfdf5;color:#047857}.stCan{background:#fef2f2;color:#b91c1c}.stPay{background:#f5f3ff;color:#6d28d9}
.orderCard .meta{color:#3f5d4c;line-height:1.55;margin:8px 0}
.orderBtns{display:flex;gap:7px;flex-wrap:wrap;margin-top:12px}
.dangerZone{border:2px solid #fecaca;background:#fffafa;border-radius:24px;padding:24px;margin-top:20px}
.dangerZone h3{color:#b91c1c;margin-top:0}
.setGroup{margin-bottom:18px}
.footerCols{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:24px;text-align:left;background:#0c2e1f;color:#a7d7bb;border-radius:28px;padding:34px;margin-top:48px}
.footerCols h4{color:#fff;margin:0 0 12px}
.footerCols button{display:block;background:none;border:0;color:#a7d7bb;font-weight:600;padding:4px 0;cursor:pointer;font-size:14.5px}
.footerCols button:hover{color:#fff}
@media(max-width:900px){.adminShell{grid-template-columns:1fr}.sideBar{position:static;display:flex;flex-wrap:wrap;align-items:center}.sideBar h3{width:100%}.sideBar button{width:auto;flex:1;justify-content:center}.checkoutGrid{grid-template-columns:1fr}.summaryCard{position:static}.modal{grid-template-columns:1fr}.footerCols{grid-template-columns:1fr 1fr}.formGrid{grid-template-columns:1fr}.headSearch{display:none}}
`;
const HASH: any = { shop: "#shop", admin: "#admin", auth: "#signin", track: "#track", cart: "#cart", done: "#done" };
const FROM_HASH: any = { "#shop": "shop", "#admin": "admin", "#signin": "auth", "#track": "track", "#cart": "cart", "#done": "done", "": "shop" };
const TITLES: any = { shop: "Emerald Microgreen — Fresh Microgreens in Chennai", admin: "Admin Panel · Emerald Microgreen", auth: "Sign in · Emerald Microgreen", track: "Track Order · Emerald Microgreen", cart: "Cart & Checkout · Emerald Microgreen", done: "Order Placed · Emerald Microgreen" };
const F = ({ label, children, hint }: any) => <div className="field"><label>{label}</label>{children}{hint && <small>{hint}</small>}</div>;
export default function Page() {
  const [products, setProducts] = useState<any[]>([]), [settings, setSettings] = useState<any>({}), [me, setMe] = useState<any>(null), [setupNeeded, setSetupNeeded] = useState(false);
  const [q, setQ] = useState(""), [cat, setCat] = useState("All"), [cart, setCart] = useState<any[]>([]), [wish, setWish] = useState<number[]>([]);
  const [view, setViewState] = useState("shop"), [msg, setMsg] = useState(""), [order, setOrder] = useState<any>(null), [qr, setQr] = useState(""), [upiUri, setUpiUri] = useState("");
  const [form, setForm] = useState<any>({}), [admin, setAdmin] = useState<any>(null), [bot, setBot] = useState(false), [chat, setChat] = useState<any[]>([{ from: "bot", text: "Vanakkam! Naan EMD AI. Products, delivery, COD, UPI pathi kelunga." }]), [chatIn, setChatIn] = useState("");
  const [loading, setLoading] = useState(true), [cartOpen, setCartOpen] = useState(false), [addedId, setAddedId] = useState<any>(null), [fly, setFly] = useState<any>(null), [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [authTab, setAuthTab] = useState("login"), [packSel, setPackSel] = useState<any>({}), [qv, setQv] = useState<any>(null), [qvPack, setQvPack] = useState(1), [qvQty, setQvQty] = useState(1);
  const token = typeof window !== "undefined" ? localStorage.getItem("emd_token") || "" : "";
  const adminToken = typeof window !== "undefined" ? localStorage.getItem("emd_admin") || "" : "";
  const go = (v: string) => { setViewState(v); if (typeof window !== "undefined" && location.hash !== HASH[v]) history.pushState(null, "", HASH[v]); };
  const setView = go;
  const load = async () => { try { const j = await api({ action: "state", token }); setProducts(j.products); setSettings(j.settings); setMe(j.me); setSetupNeeded(j.adminSetupNeeded); } catch (e: any) { setMsg(e.message); } setLoading(false); };
  const loadAdmin = async () => { try { setAdmin(await api({ action: "adminData", adminToken })); } catch (e: any) { setMsg(e.message); } };
  useEffect(() => { load(); const fromHash = () => { const v = FROM_HASH[location.hash] || "shop"; setViewState(v); if (v === "admin" && localStorage.getItem("emd_admin")) loadAdmin(); }; fromHash(); window.addEventListener("hashchange", fromHash); return () => window.removeEventListener("hashchange", fromHash); }, []);
  useEffect(() => { document.title = TITLES[view] || TITLES.shop; window.scrollTo({ top: 0 }); setMsg(""); }, [view]);
  useEffect(() => { const cid = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID; if (!cid) return; const render = () => { const el = document.getElementById("gbtn"); if (el && (window as any).google) (window as any).google.accounts.id.renderButton(el, { theme: "outline", size: "large", text: "continue_with", width: 320 }); };
    if ((window as any).google) { render(); return; }
    const s = document.createElement("script"); s.src = "https://accounts.google.com/gsi/client"; s.async = true;
    s.onload = () => { (window as any).google?.accounts.id.initialize({ client_id: cid, callback: async (r: any) => { try { const j = await api({ action: "google", credential: r.credential }); localStorage.setItem("emd_token", j.token); setMe(j.me); go("shop"); } catch (e: any) { setMsg(e.message); } } }); render(); };
    document.body.appendChild(s); }, [view]);
  const cats = ["All", ...Array.from(new Set(products.map(p => p.category).filter(Boolean)))];
  const list = products.filter(p => (cat === "All" || p.category === cat) && (p.name + p.description).toLowerCase().includes(q.toLowerCase()));
  const subtotal = cart.reduce((s, i) => s + Math.round(i.price * i.pack) * i.qty, 0);
  const delivery = subtotal >= +(settings.freeAbove || 499) || subtotal === 0 ? 0 : +(settings.delivery || 49);
  const add = (p: any, pack = 1, qty = 1) => { setCart(c => { const f = c.find(i => i.id === p.id && i.pack === pack); return f ? c.map(i => i === f ? { ...i, qty: i.qty + qty } : i) : [...c, { id: p.id, name: p.name, price: p.price, pack, qty }]; }); setAddedId(p.id + "-" + pack); setFly(Date.now()); setTimeout(() => setAddedId(null), 1400); setTimeout(() => setFly(null), 850); };
  const setQty = (x: number, d: number) => setCart(c => c.map((i, y) => y === x ? { ...i, qty: i.qty + d } : i).filter(i => i.qty > 0));
  const pw = form.password || ""; const rules = [["8-64 characters", pw.length >= 8 && pw.length <= 64], ["Uppercase letter", /[A-Z]/.test(pw)], ["Lowercase letter", /[a-z]/.test(pw)], ["Number", /[0-9]/.test(pw)], ["Special character", /[^A-Za-z0-9]/.test(pw)]];
  const doAuth = async (action: string) => { try { const j = await api({ action, ...form }); localStorage.setItem("emd_token", j.token); setMe(j.me); go("shop"); setMsg("Welcome " + j.me.name + " 🌱"); } catch (e: any) { setMsg(e.message); } };
  const checkout = async () => { try { const j = await api({ action: "placeOrder", items: cart, name: form.name || me?.name, phone: form.phone, email: form.email || me?.email, address: form.address, payment: form.payment || "cod" }); setOrder(j.order); setQr(j.qr); setUpiUri(j.upiUri); setCart([]); go("done"); load(); } catch (e: any) { setMsg(e.message); } };
  const adminAct = async (b: any) => { try { await api({ ...b, adminToken }); loadAdmin(); load(); } catch (e: any) { setMsg(e.message); } };
  const askBot = (preset?: string) => { const raw = preset ?? chatIn; if (!raw.trim()) return; const t = raw.toLowerCase(); let a = "Products, vilai, delivery, COD, UPI pathi kelunga bro."; const hit = products.find(p => t.includes(p.name.toLowerCase().split(" ")[0])); if (t.includes("delivery") || t.includes("eppo")) a = `Chennai delivery ${inr(+(settings.delivery || 49))}, ${inr(+(settings.freeAbove || 499))} mela free.`; else if (t.includes("cod") || t.includes("cash")) a = "COD irukku bro. Delivery apo cash kudunga."; else if (t.includes("upi")) a = settings.upiId ? "UPI QR checkout-la varum, exact amount pay panni UTR enter pannunga." : "UPI innum setup pannala, COD use pannunga."; else if (!products.length) a = "Fresh harvest coming soon. Products innum add pannala."; else if (hit) a = `${hit.name}: ${inr(hit.price)}, stock ${hit.stock} packs.`; else if (t.includes("vilai") || t.includes("price")) a = products.map(p => `${p.name} ${inr(p.price)}`).join(", "); setChat(c => [...c, { from: "me", text: raw }, { from: "bot", text: a }]); setChatIn(""); };
  const btn = "btn", inp = "inp";
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const freeAbove = +(settings.freeAbove || 499);
  const leaves = [["6%", 17, 0, 11], ["18%", 13, 2.4, 13], ["47%", 19, 1.2, 10], ["68%", 14, 3.6, 12], ["84%", 18, .7, 11], ["94%", 12, 2.9, 14]] as any[];
  const ticker = ["🌱 Harvested fresh in Chennai", "🚚 Free delivery above " + inr(freeAbove), "💵 Cash on delivery", "📱 Direct UPI QR — zero commission", "🥗 Seed to your plate", "🤖 EMD AI help anytime"];
  const back = <button className="backLink" onClick={() => go("shop")}>← Back to shop</button>;
  return <main className="emd">
    <style>{CSS}</style>
    <header className="top">
      <div className="logo" style={{ cursor: "pointer" }} onClick={() => go("shop")}><span className="logoMark">🌱</span><span>Emerald Microgreen<small>FRESH · CHENNAI</small></span></div>
      {view === "shop" && <input className="headSearch" placeholder="🔍 Search microgreens…" value={q} onChange={e => setQ(e.target.value)} />}
      <nav className="nav">
        <button className={btn + (view === "shop" ? "" : " btnGhost")} onClick={() => go("shop")}>🥗 Shop</button>
        <button className={btn + (view === "track" ? "" : " btnGhost")} onClick={() => go("track")}>📦 Track order</button>
        <button className={btn + " cartBtn" + (view === "cart" ? "" : "")} onClick={() => setCartOpen(true)}>🛒 Cart{cartCount > 0 && <span key={cartCount} className="badge">{cartCount}</span>}</button>
        {me ? <button className={btn + " btnGhost"} onClick={async () => { await api({ action: "logout", token }); localStorage.removeItem("emd_token"); setMe(null); go("shop"); }}>{me.name} · Sign out</button> : <button className={btn + (view === "auth" ? "" : " btnGhost")} onClick={() => go("auth")}>Sign in</button>}
        <button className={btn + " btnDark"} onClick={() => { go("admin"); if (adminToken) loadAdmin(); }}>Admin panel</button>
      </nav>
    </header>
    {msg && <p className="msg">{msg}</p>}
    {view === "shop" && <>
    <div className="marquee"><div className="marqueeTrack">{[...ticker, ...ticker].map((t, i) => <span key={i}>{t}</span>)}</div></div>
    <section className="hero" onMouseMove={e => { const r = (e.currentTarget as HTMLElement).getBoundingClientRect(); setTilt({ x: (e.clientX - r.left) / r.width - .5, y: (e.clientY - r.top) / r.height - .5 }); }} onMouseLeave={() => setTilt({ x: 0, y: 0 })}>
      {leaves.map(([l, s, d, dur]: any, i: number) => <span key={i} className="leaf" style={{ left: l, fontSize: s, animationDelay: d + "s", animationDuration: dur + "s" }}>🍃</span>)}
      <div className="heroGrid">
        <div>
          <span className="pill">🌿 Grown fresh · Harvested to order</span>
          <h2>Fresh microgreens,<br /><em>seed to your plate</em> 🌱</h2>
          <p>Chennai delivery · Cash on delivery · Direct UPI QR · Free delivery above {inr(freeAbove)}. Small leaves, big nutrition — cut fresh, packed fresh, delivered fresh.</p>
          <div className="heroCtas">
            <button className={btn + " ctaBig"} onClick={() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" })}>🥗 Shop fresh greens</button>
            <button className={btn + " btnGhost ctaBig"} onClick={() => setBot(true)}>🤖 Ask EMD AI</button>
          </div>
          <div className="trust"><span>🚚 Chennai delivery</span><span>💵 COD available</span><span>📱 UPI QR</span><span>🌱 No stale stock</span></div>
        </div>
        <div className="scene" style={{ transform: `rotateY(${tilt.x * 14}deg) rotateX(${-tilt.y * 12}deg)` }}>
          <div className="ring"></div><div className="orb">🌱</div>
          <div className="floatCard fc1"><span className="ic">🌶️</span><span>Radish<small>spicy crunch</small></span></div>
          <div className="floatCard fc2"><span className="ic">🌿</span><span>Cumin leaves<small>aromatic fresh</small></span></div>
          <div className="floatCard fc3"><span className="ic">🌻</span><span>Sunflower<small>nutty &amp; crisp</small></span></div>
        </div>
      </div>
    </section>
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
      : <div className="grid">{list.map((p, idx) => { const pack = packSel[p.id] || 1; const disc = p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0; return <article key={p.id} className="card" style={{ animationDelay: (idx % 8) * 0.06 + "s", cursor: "pointer" }} onClick={() => { setQv(p); setQvPack(pack); setQvQty(1); }}>
        {disc > 0 && <span className="disc">{disc}% OFF</span>}
        {p.image ? <img src={p.image} alt={p.name} className="cardImg" /> : <div className="cardImgPh">🌱</div>}
        <h3>{p.name}</h3><p>{p.description}</p>
        <p><span className="fresh">⭐ Harvested fresh</span> <span className={"stockTag" + (p.stock ? "" : " out")}>{p.stock ? "In stock · " + p.stock : "Sold out"}</span></p>
        <p><span className="price">{inr(p.price * pack)}</span> {p.mrp > p.price && <s>{inr(p.mrp * pack)}</s>} <small style={{ color: "#7d9687", fontWeight: 700 }}>/ {pack === 1 ? "100g" : "250g"}</small></p>
        <div className="packTog" onClick={e => e.stopPropagation()}>
          <button className={pack === 1 ? "on" : ""} onClick={() => setPackSel({ ...packSel, [p.id]: 1 })}>100g · {inr(p.price)}</button>
          <button className={pack === 1.8 ? "on" : ""} onClick={() => setPackSel({ ...packSel, [p.id]: 1.8 })}>250g · {inr(p.price * 1.8)}</button>
        </div>
        <div className="cardBtns" onClick={e => e.stopPropagation()}>
          <button className={btn} style={{ flex: 1 }} disabled={!p.stock} onClick={() => add(p, pack)}>{addedId === p.id + "-" + pack ? "Added! ✅" : "🛒 Add to cart"}</button>
          <button className={btn + " wish"} aria-label="Wishlist" onClick={() => setWish(w => w.includes(p.id) ? w.filter(x => x !== p.id) : [...w, p.id])}>{wish.includes(p.id) ? "♥" : "♡"}</button>
        </div></article>; })}</div>}
    <footer className="footerCols">
      <div><h4>🌱 Emerald Microgreen</h4><p style={{ lineHeight: 1.6, margin: 0 }}>Emerald Microgreen Private Limited, Chennai. Fresh microgreens, harvested to order, delivered to your door.</p></div>
      <div><h4>Shop</h4><button onClick={() => { setCat("All"); document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }); }}>All microgreens</button><button onClick={() => setCartOpen(true)}>Your cart</button><button onClick={() => go("track")}>Track order</button></div>
      <div><h4>Help</h4><button onClick={() => setBot(true)}>Ask EMD AI</button><button onClick={() => go("auth")}>Sign in / Create account</button><button onClick={() => go("admin")}>Admin panel</button></div>
      <div><h4>Delivery &amp; payment</h4><p style={{ lineHeight: 1.7, margin: 0 }}>🚚 Chennai delivery {inr(+(settings.delivery || 49))}<br />🎉 Free above {inr(freeAbove)}<br />💵 Cash on delivery<br />📱 Direct UPI QR</p></div>
    </footer>
    </>}
    {view === "cart" && <>
      <div className="pageHead">{back}<h1>🛒 Cart &amp; checkout</h1><p>Check your greens, fill delivery details, place the order.</p></div>
      {!cart.length ? <div className="empty" style={{ marginTop: 22 }}><span className="big">🧺</span><h3 className="secTitle">Your cart is empty</h3><p style={{ color: "#52705e" }}>Fresh greens add pannunga bro 🌱</p><button className={btn + " ctaBig"} onClick={() => go("shop")}>🥗 Go to shop</button></div>
      : <div className="checkoutGrid">
        <div>
          <section className="adminCard"><h3>Your items ({cartCount})</h3>
            {cart.map((i, x) => <div key={x} className="cartLine"><span>🌱 <b>{i.name}</b><br /><small style={{ color: "#52705e" }}>{i.pack === 1 ? "100g pack" : "250g pack"} · {inr(i.price * i.pack)} each</small></span>
              <span style={{ display: "flex", gap: 10, alignItems: "center" }}><span className="qtyCtl"><button onClick={() => setQty(x, -1)}>−</button><b>{i.qty}</b><button onClick={() => setQty(x, 1)}>+</button></span><b>{inr(i.price * i.pack * i.qty)}</b></span></div>)}
            <p style={{ color: "#047857", fontWeight: 800 }}>{subtotal >= freeAbove ? "🎉 Free delivery unlocked!" : `Add ${inr(freeAbove - subtotal)} more for FREE delivery`}</p>
            <div className="progress"><i style={{ width: Math.min(100, subtotal / freeAbove * 100) + "%" }}></i></div>
          </section>
          <section className="adminCard" style={{ marginTop: 18 }}><h3>Delivery details</h3><p className="sub">Chennai delivery only.</p>
            <div className="formGrid">
              <F label="Your name"><input className={inp} placeholder="e.g. Priya Sharma" defaultValue={me?.name || ""} onChange={e => setForm({ ...form, name: e.target.value })} /></F>
              <F label="Mobile number"><input className={inp} placeholder="10-digit mobile" inputMode="tel" onChange={e => setForm({ ...form, phone: e.target.value })} /></F>
              <div className="full"><F label="Email (optional)"><input className={inp} placeholder="you@example.com" defaultValue={me?.email || ""} onChange={e => setForm({ ...form, email: e.target.value })} /></F></div>
              <div className="full"><F label="Delivery address"><textarea className={inp} rows={3} placeholder="House no, street, area, landmark, pincode — Chennai" onChange={e => setForm({ ...form, address: e.target.value })} /></F></div>
            </div>
            <F label="Payment method"><div className="payCards">
              <div className={"payCard" + ((form.payment || "cod") === "cod" ? " on" : "")} onClick={() => setForm({ ...form, payment: "cod" })}>💵 Cash on delivery<small>Pay cash when your greens arrive</small></div>
              <div className={"payCard" + (form.payment === "upi" ? " on" : "") + (settings.upiId ? "" : " off")} onClick={() => settings.upiId && setForm({ ...form, payment: "upi" })}>📱 Pay via UPI QR<small>{settings.upiId ? "Scan QR, pay exact amount, enter UTR" : "Setup pending — use COD for now"}</small></div>
            </div></F>
            {settings.paymentLink && <p>Prefer card/netbanking? <a href={settings.paymentLink} target="_blank" style={{ color: "#047857", fontWeight: 800 }}>Pay online (UPI/card) ↗</a></p>}
          </section>
        </div>
        <aside className="summaryCard"><h3 style={{ marginTop: 0 }}>Order summary</h3>
          {cart.map((i, x) => <div key={x} className="row"><span>{i.name} ({i.pack === 1 ? "100g" : "250g"}) × {i.qty}</span><span>{inr(i.price * i.pack * i.qty)}</span></div>)}
          <div className="row"><span>Subtotal</span><span>{inr(subtotal)}</span></div>
          <div className="row"><span>Delivery</span><span>{delivery ? inr(delivery) : "FREE 🎉"}</span></div>
          <div className="row tot"><span>Total</span><span>{inr(subtotal + delivery)}</span></div>
          <button className={btn + " ctaBig wide"} style={{ marginTop: 16 }} onClick={checkout}>Place order 🚚</button>
          <p style={{ color: "#7d9687", fontSize: 13, textAlign: "center" }}>Harvested fresh after you order 🌱</p>
        </aside>
      </div>}
    </>}
    {view === "done" && order && <>
      <div className="pageHead">{back}<h1>🎉 Order placed!</h1><p>We will harvest your greens fresh and deliver in Chennai.</p></div>
      <section className="centerCard" style={{ maxWidth: 560, textAlign: "center" }}>
        <div style={{ fontSize: 64 }}>🥗</div>
        <p style={{ color: "#52705e", fontWeight: 700, margin: "6px 0 0" }}>Your order code — save this for tracking</p>
        <div className="successCode">{order.code}</div>
        <p><b>Total {inr(order.total)}</b> · {order.payment_status}</p>
        {qr && <><img src={qr} alt="UPI QR" width={280} style={{ borderRadius: 18, border: "1px solid #e2f2e7" }} />
          <p><a href={upiUri} style={{ color: "#047857", fontWeight: 800 }}>📱 Open UPI app</a> — exact amount {inr(order.total)} pay pannunga.</p>
          <F label="UTR / Transaction ID (after paying)"><input className={inp} placeholder="12-digit UTR from your UPI app" onChange={e => setForm({ ...form, utr: e.target.value })} /></F>
          <button className={btn + " wide"} onClick={async () => { try { const j = await api({ action: "submitUtr", code: order.code, phone: order.phone, utr: form.utr || "" }); setMsg(j.message); } catch (e: any) { setMsg(e.message); } }}>{form.utr ? "Submit UTR" : "I paid, add UTR later"}</button></>}
        <div style={{ display: "flex", gap: 9, marginTop: 18, flexWrap: "wrap" }}>
          <button className={btn + " btnGhost"} style={{ flex: 1 }} onClick={() => go("track")}>📦 Track order</button>
          <button className={btn} style={{ flex: 1 }} onClick={() => go("shop")}>🥗 Continue shopping</button>
        </div>
      </section>
    </>}
    {view === "track" && <>
      <div className="pageHead">{back}<h1>📦 Track your order</h1><p>Enter your order code and mobile number.</p></div>
      <section className="centerCard" style={{ maxWidth: 560 }}>
        <F label="Order code"><input className={inp} placeholder="e.g. EMDABC123" onChange={e => setForm({ ...form, code: e.target.value })} /></F>
        <F label="Mobile number"><input className={inp} placeholder="Mobile number used in the order" inputMode="tel" onChange={e => setForm({ ...form, phone: e.target.value })} /></F>
        <button className={btn + " ctaBig wide"} onClick={async () => { try { const j = await api({ action: "track", code: form.code, phone: form.phone }); setOrder(j.order); setMsg(""); } catch (e: any) { setOrder(null); setMsg(e.message); } }}>Track order</button>
        {order && order.code && <div style={{ marginTop: 22 }}>
          <p style={{ textAlign: "center" }}><b>{order.code}</b> · {inr(order.total)} · <span className="tag stPay">{order.payment_status}</span></p>
          {order.status === "cancelled" ? <p style={{ textAlign: "center", color: "#b91c1c", fontWeight: 800 }}>❌ This order was cancelled.</p>
          : <div className="timeline">{[["harvesting", "✂️", "Harvesting"], ["out for delivery", "🚚", "Out for delivery"], ["delivered", "🥗", "Delivered"]].map(([st, ic, label], i) => { const cur = ["harvesting", "out for delivery", "delivered"].indexOf(order.status); return <div key={st} className={"tlStep" + (i <= cur ? " done" : "")}><div className="dot">{i <= cur ? "✓" : ic}</div>{label}</div>; })}</div>}
          {!!order.items?.length && <div>{order.items.map((i: any, x: number) => <div key={x} className="cartLine"><span>🌱 {i.name} ({i.pack === 1 ? "100g" : "250g"}) × {i.qty}</span><b>{inr(i.price * i.pack * i.qty)}</b></div>)}</div>}
          {order.payment === "upi" && !order.utr && order.payment_status !== "Paid via UPI" && <div style={{ marginTop: 16 }}>
            <F label="Add your UTR (paid via UPI but didn't enter it?)"><input className={inp} placeholder="12-digit UTR / Transaction ID" onChange={e => setForm({ ...form, utr: e.target.value })} /></F>
            <button className={btn + " wide"} onClick={async () => { try { const j = await api({ action: "submitUtr", code: form.code, phone: form.phone, utr: form.utr }); setMsg(j.message); } catch (e: any) { setMsg(e.message); } }}>Submit UTR</button>
          </div>}
        </div>}
      </section>
    </>}
    {view === "auth" && <>
      <div className="pageHead">{back}</div>
      <section className="centerCard">
        <div style={{ textAlign: "center" }}><span className="logoMark" style={{ margin: "0 auto" }}>🌱</span>
          <h2 style={{ marginTop: 12 }}>{authTab === "register" ? "Create your account" : "Welcome back"}</h2>
          <p style={{ color: "#52705e", margin: "4px 0 0" }}>Fresh microgreens, faster checkout, easy order tracking.</p></div>
        <div className="tabs">
          <button className={authTab === "register" ? "on" : ""} onClick={() => setAuthTab("register")}>Create account</button>
          <button className={authTab === "login" ? "on" : ""} onClick={() => setAuthTab("login")}>Sign in</button>
        </div>
        {authTab === "register" && <F label="Your name"><input className={inp} placeholder="e.g. Priya Sharma" onChange={e => setForm({ ...form, name: e.target.value })} /></F>}
        <F label="Email address"><input className={inp} type="email" placeholder="you@example.com" onChange={e => setForm({ ...form, email: e.target.value })} /></F>
        <F label="Password"><input className={inp} type="password" placeholder="Your password" onChange={e => setForm({ ...form, password: e.target.value })} /></F>
        {authTab === "register" && <div style={{ background: "#f7fef9", border: "1px solid #e2f2e7", borderRadius: 14, padding: "10px 14px" }}>
          {rules.map(([r, ok]: any) => <div key={r} className="rule" style={{ color: ok ? "#059669" : "#8aa393" }}>{ok ? "✓" : "○"} {r}</div>)}
        </div>}
        <button className={btn + " ctaBig wide"} style={{ marginTop: 16 }} onClick={() => doAuth(authTab)}>{authTab === "register" ? "Create account 🌱" : "Sign in"}</button>
        <div className="orDiv">or</div>
        <div id="gbtn" style={{ display: "flex", justifyContent: "center", minHeight: 44 }}></div>
        {!process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID && <p style={{ textAlign: "center", color: "#8aa393" }}>Continue with Google: set NEXT_PUBLIC_GOOGLE_CLIENT_ID in Vercel env.</p>}
        <p style={{ textAlign: "center", color: "#7d9687", fontSize: 13.5 }}>Guest checkout-um irukku — account illama kooda order pannalaam 💵</p>
      </section>
    </>}
    {view === "admin" && (!admin ? <>
      <div className="pageHead">{back}</div>
      <section className="centerCard">
        <div style={{ textAlign: "center" }}><span className="logoMark" style={{ margin: "0 auto", background: "linear-gradient(145deg,#123524,#0a1f16)" }}>🛠️</span>
          <h2 style={{ marginTop: 12 }}>{setupNeeded ? "Set up your admin account" : "Admin login"}</h2>
          <p style={{ color: "#52705e", margin: "4px 0 0" }}>{setupNeeded ? "First time only — after this, setup closes permanently." : "Emerald Microgreen store management."}</p></div>
        {setupNeeded && <F label="One-time setup code" hint="From Vercel env ADMIN_SETUP_CODE — Tony will give this privately."><input className={inp} placeholder="Enter setup code" onChange={e => setForm({ ...form, code: e.target.value })} /></F>}
        <F label="Admin username"><input className={inp} placeholder="Choose a username" autoComplete="username" onChange={e => setForm({ ...form, username: e.target.value })} /></F>
        <F label="Admin password"><input className={inp} type="password" placeholder="Strong password" autoComplete={setupNeeded ? "new-password" : "current-password"} onChange={e => setForm({ ...form, password: e.target.value })} /></F>
        {setupNeeded && <div style={{ background: "#f7fef9", border: "1px solid #e2f2e7", borderRadius: 14, padding: "10px 14px" }}>
          {rules.map(([r, ok]: any) => <div key={r} className="rule" style={{ color: ok ? "#059669" : "#8aa393" }}>{ok ? "✓" : "○"} {r}</div>)}
        </div>}
        <button className={btn + " btnDark ctaBig wide"} style={{ marginTop: 16 }} onClick={async () => { try { const j = await api({ action: setupNeeded ? "adminSetup" : "adminLogin", ...form }); localStorage.setItem("emd_admin", j.adminToken); setSetupNeeded(false); setTimeout(loadAdmin, 300); } catch (e: any) { setMsg(e.message); } }}>{setupNeeded ? "Create admin account" : "Login to admin panel"}</button>
        <p style={{ textAlign: "center", color: "#7d9687", fontSize: 13.5 }}>🔒 Password yaarukkum share pannaadhinga.</p>
      </section>
    </> : <>
      <div className="pageHead">{back}<h1>🛠️ Admin panel</h1><p>Emerald Microgreen Private Limited — store management.</p></div>
      <Admin admin={admin} btn={btn} inp={inp} act={adminAct} F={F} />
    </>)}
    {fly && <span key={fly} className="fly" style={{ left: "45vw", top: "62vh" }}>🌱</span>}
    {qv && <div className="modalWrap" onClick={() => setQv(null)}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="chip" style={{ position: "absolute", top: 14, right: 14, zIndex: 2 }} onClick={() => setQv(null)}>✕</button>
        {qv.image ? <img src={qv.image} alt={qv.name} /> : <div className="cardImgPh">🌱</div>}
        <div>
          <span className="fresh">⭐ Harvested fresh</span>
          <h2 style={{ margin: "10px 0 4px", fontSize: 28, letterSpacing: "-.5px" }}>{qv.name}</h2>
          <p style={{ color: "#52705e", lineHeight: 1.55 }}>{qv.description}</p>
          <p><span className="price" style={{ fontSize: 28 }}>{inr(qv.price * qvPack)}</span> {qv.mrp > qv.price && <><s>{inr(qv.mrp * qvPack)}</s> <span className="tag" style={{ background: "#fff7ed", color: "#c2410c" }}>{Math.round((1 - qv.price / qv.mrp) * 100)}% OFF</span></>}</p>
          <p><span className={"stockTag" + (qv.stock ? "" : " out")}>{qv.stock ? "In stock · " + qv.stock + " packs" : "Sold out"}</span></p>
          <F label="Pack size"><div className="packTog">
            <button className={qvPack === 1 ? "on" : ""} onClick={() => setQvPack(1)}>100g · {inr(qv.price)}</button>
            <button className={qvPack === 1.8 ? "on" : ""} onClick={() => setQvPack(1.8)}>250g · {inr(qv.price * 1.8)}</button>
          </div></F>
          <F label="Quantity"><span className="qtyCtl"><button onClick={() => setQvQty(Math.max(1, qvQty - 1))}>−</button><b>{qvQty}</b><button onClick={() => setQvQty(qvQty + 1)}>+</button></span></F>
          <button className={btn + " ctaBig wide"} disabled={!qv.stock} onClick={() => { add(qv, qvPack, qvQty); setQv(null); setCartOpen(true); }}>{qv.stock ? `🛒 Add ${qvQty} to cart · ${inr(qv.price * qvPack * qvQty)}` : "Sold out"}</button>
          <p style={{ color: "#7d9687", fontSize: 13.5 }}>🚚 Chennai delivery · 💵 COD · 📱 UPI QR · Free above {inr(freeAbove)}</p>
        </div>
      </div>
    </div>}
    {cartOpen && <div className="drawerWrap" onClick={() => setCartOpen(false)}>
      <aside className="drawer" onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><h2 style={{ margin: 0 }}>🛒 Your cart</h2><button className="chip" onClick={() => setCartOpen(false)}>✕ Close</button></div>
        <p style={{ color: "#047857", fontWeight: 800 }}>{subtotal >= freeAbove ? "🎉 Free delivery unlocked!" : cart.length ? `Add ${inr(freeAbove - subtotal)} more for FREE delivery` : "Fresh greens add pannunga 🌱"}</p>
        <div className="progress"><i style={{ width: Math.min(100, subtotal / freeAbove * 100) + "%" }}></i></div>
        {!cart.length && <p style={{ textAlign: "center", fontSize: 44 }}>🧺</p>}
        {cart.map((i, x) => <div key={x} className="cartLine"><span>🌱 <b>{i.name}</b><br /><small style={{ color: "#52705e" }}>{i.pack === 1 ? "100g" : "250g"} · {inr(i.price * i.pack)} each</small></span>
          <span style={{ display: "flex", gap: 8, alignItems: "center" }}><span className="qtyCtl"><button onClick={() => setQty(x, -1)}>−</button><b>{i.qty}</b><button onClick={() => setQty(x, 1)}>+</button></span><b>{inr(i.price * i.pack * i.qty)}</b></span></div>)}
        {!!cart.length && <><p>Subtotal {inr(subtotal)} · Delivery {delivery ? inr(delivery) : "FREE"}<br /><b style={{ fontSize: 19 }}>Total {inr(subtotal + delivery)}</b></p>
        <button className={btn + " ctaBig"} style={{ width: "100%" }} onClick={() => { setCartOpen(false); go("cart"); }}>Checkout 🚚</button></>}
      </aside>
    </div>}
    {view !== "admin" && <>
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
    </>}
    <nav className="bottomNav">
      <button className={view === "shop" ? "on" : ""} onClick={() => go("shop")}><span>🥗</span>Shop</button>
      <button className={view === "track" ? "on" : ""} onClick={() => go("track")}><span>📦</span>Track</button>
      <button className={view === "cart" ? "on" : ""} onClick={() => setCartOpen(true)}><span>🛒</span>Cart{cartCount ? " (" + cartCount + ")" : ""}</button>
      <button className={view === "auth" ? "on" : ""} onClick={() => go(me ? "shop" : "auth")}><span>👤</span>{me ? me.name.split(" ")[0] : "Sign in"}</button>
    </nav>
  </main>;
}
function Admin({ admin, btn, inp, act, F }: any) {
  const [section, setSection] = useState("dashboard");
  const [p, setP] = useState<any>({ name: "", category: "Microgreens", description: "", price: "", mrp: "", stock: "", live: true });
  const [s, setS] = useState<any>(admin.settings || {});
  const [drag, setDrag] = useState(false);
  useEffect(() => { setS(admin.settings || {}); }, [admin.settings]);
  const photo = (f: File) => { const img = new Image(); img.onload = () => { const c = document.createElement("canvas"); const scale = Math.min(1, 1600 / Math.max(img.width, img.height)); c.width = img.width * scale; c.height = img.height * scale; c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height); setP((old: any) => ({ ...old, image: c.toDataURL("image/jpeg", 0.85) })); }; img.src = URL.createObjectURL(f); };
  const orderValue = admin.orders.reduce((a: number, o: any) => a + o.total, 0);
  const lowStock = admin.products.filter((x: any) => x.live && x.stock <= 5).length;
  const newOrders = admin.orders.filter((o: any) => o.status === "harvesting").length;
  const stCls = (st: string) => st === "delivered" ? "stDel" : st === "out for delivery" ? "stOut" : st === "cancelled" ? "stCan" : "stHarv";
  const orderCard = (o: any) => <div key={o.id} className="orderCard">
    <div className="orderTop"><b style={{ fontSize: 18 }}>{o.code}</b><span style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><span className={"tag " + stCls(o.status)}>{o.status}</span><span className="tag stPay">{o.payment_status}</span></span></div>
    <p className="meta">👤 <b>{o.customer_name}</b> · 📞 {o.phone}{o.email ? " · ✉️ " + o.email : ""}<br />📍 {o.address}<br />
      {(o.items || []).map((i: any, x: number) => <span key={x}>🌱 {i.name} ({i.pack === 1 ? "100g" : "250g"}) × {i.qty} — {inr(i.price * i.pack * i.qty)}<br /></span>)}
      💰 <b>Total {inr(o.total)}</b> · {o.payment === "upi" ? "📱 UPI" : "💵 COD"}{o.payment === "upi" ? (o.utr ? " · UTR " + o.utr : " · ⚠️ UTR not submitted") : ""}</p>
    <div className="orderBtns">
      <a href={"tel:" + o.phone}><button className={btn + " btnGhost smallBtn"}>📞 Call</button></a>
      <a href={"https://wa.me/91" + o.phone} target="_blank"><button className={btn + " btnGhost smallBtn"}>💬 WhatsApp</button></a>
      {["harvesting", "out for delivery", "delivered", "cancelled"].map(st => <button key={st} className={btn + " smallBtn" + (o.status === st ? "" : " btnGhost")} onClick={() => act({ action: "orderUpdate", id: o.id, status: st })}>{st}</button>)}
      {o.payment === "upi" && <><button className={btn + " smallBtn"} onClick={() => act({ action: "orderUpdate", id: o.id, paymentStatus: o.utr ? "Paid via UPI" : "Paid via UPI - verified without UTR" })}>✅ Mark paid</button>
      <button className={btn + " btnDanger smallBtn"} onClick={() => act({ action: "orderUpdate", id: o.id, paymentStatus: "Payment not received" })}>Payment not received</button></>}
    </div>
  </div>;
  return <div className="adminShell">
    <aside className="sideBar">
      <h3>🌱 Seller Central</h3>
      <button className={section === "dashboard" ? "on" : ""} onClick={() => setSection("dashboard")}>📊 Dashboard</button>
      <button className={section === "products" ? "on" : ""} onClick={() => setSection("products")}>🥗 Products<span className="cnt">{admin.products.length}</span></button>
      <button className={section === "orders" ? "on" : ""} onClick={() => setSection("orders")}>📦 Orders<span className="cnt">{newOrders} new</span></button>
      <button className={section === "settings" ? "on" : ""} onClick={() => setSection("settings")}>⚙️ Settings</button>
      <button onClick={() => { localStorage.removeItem("emd_admin"); location.hash = "#shop"; location.reload(); }}>🚪 Admin logout</button>
    </aside>
    <div>
      {section === "dashboard" && <>
        <div className="statGrid">
          <div className="stat"><span className="ic">🥗</span><b>{admin.products.filter((x: any) => x.live).length}</b><span>Live products</span></div>
          <div className="stat"><span className="ic">📦</span><b>{admin.orders.length}</b><span>Total orders ({newOrders} harvesting)</span></div>
          <div className="stat"><span className="ic">💰</span><b>{inr(orderValue)}</b><span>Total order value</span></div>
          <div className="stat"><span className="ic">⚠️</span><b>{lowStock}</b><span>Low stock (≤5 packs)</span></div>
        </div>
        <section className="adminCard" style={{ marginTop: 18 }}><h3>Quick actions</h3><p className="sub">Daily work, one tap.</p>
          <div style={{ display: "flex", gap: 9, flexWrap: "wrap" }}>
            <button className={btn} onClick={() => setSection("products")}>➕ Add product</button>
            <button className={btn + " btnGhost"} onClick={() => setSection("orders")}>📦 View orders</button>
            <button className={btn + " btnGhost"} onClick={() => setSection("settings")}>⚙️ Delivery &amp; UPI settings</button>
          </div>
        </section>
        <h3 style={{ margin: "24px 0 4px" }}>Recent orders</h3>
        {!admin.orders.length && <div className="empty"><span className="big">📦</span><p style={{ color: "#52705e", fontWeight: 700 }}>Innum orders varala. Products add panni, UPI set panni launch pannunga 🌱</p></div>}
        {admin.orders.slice(0, 5).map(orderCard)}
      </>}
      {section === "products" && <>
        <section className="adminCard"><h3>{p.id ? "✏️ Edit product" : "➕ Add product"}</h3><p className="sub">Save panna udane shop-la live aagum.</p>
          <div className="formGrid">
            <F label="Product name"><input className={inp} placeholder="e.g. Radish Microgreens" value={p.name || ""} onChange={e => setP({ ...p, name: e.target.value })} /></F>
            <F label="Category"><input className={inp} placeholder="e.g. Microgreens" value={p.category || ""} onChange={e => setP({ ...p, category: e.target.value })} /></F>
            <div className="full"><F label="Description"><textarea className={inp} rows={2} placeholder="Taste, benefit, use — e.g. Spicy crunch, great in salads & sandwiches" value={p.description || ""} onChange={e => setP({ ...p, description: e.target.value })} /></F></div>
            <F label="Price ₹ (100g pack)" hint="250g pack auto = 1.8× price"><input className={inp} type="number" placeholder="e.g. 119" value={p.price || ""} onChange={e => setP({ ...p, price: e.target.value })} /></F>
            <F label="MRP ₹ (offer strike price)"><input className={inp} type="number" placeholder="e.g. 149" value={p.mrp || ""} onChange={e => setP({ ...p, mrp: e.target.value })} /></F>
            <F label="Stock (packs available)"><input className={inp} type="number" placeholder="e.g. 20" value={p.stock || ""} onChange={e => setP({ ...p, stock: e.target.value })} /></F>
            <F label="Visibility"><select className={inp} value={p.live ? "live" : "hidden"} onChange={e => setP({ ...p, live: e.target.value === "live" })}><option value="live">🟢 Live on shop</option><option value="hidden">⚪ Hidden</option></select></F>
            <div className="full"><F label="Product photo">
              <label className={"dropBox" + (drag ? " drag" : "")} onDragOver={e => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={e => { e.preventDefault(); setDrag(false); const f = e.dataTransfer.files[0]; if (f) photo(f); }}>
                {p.image ? <img src={p.image} alt="Product preview" /> : <span style={{ fontSize: 40, display: "block" }}>📸</span>}
                {p.image ? "Photo ready ✅ — tap to change" : "Tap to upload photo, or drag & drop here"}
                <input type="file" accept="image/*" style={{ display: "none" }} onChange={e => e.target.files && photo(e.target.files[0])} />
              </label></F></div>
          </div>
          <div style={{ display: "flex", gap: 9, flexWrap: "wrap" }}>
            <button className={btn + " ctaBig"} onClick={() => { act({ action: "productSave", product: p }); setP({ name: "", category: "Microgreens", description: "", price: "", mrp: "", stock: "", live: true }); }}>{p.id ? "Save changes" : "Save product 🌱"}</button>
            {p.id && <button className={btn + " btnGhost"} onClick={() => setP({ name: "", category: "Microgreens", description: "", price: "", mrp: "", stock: "", live: true })}>Cancel edit</button>}
          </div>
        </section>
        <h3 style={{ margin: "24px 0 4px" }}>All products ({admin.products.length})</h3>
        {!admin.products.length && <div className="empty"><span className="big">🌱</span><p style={{ color: "#52705e", fontWeight: 700 }}>Innum products add pannala. Mela form-la first product add pannunga.</p></div>}
        {admin.products.map((x: any) => <div key={x.id} className="prodRow">
          {x.image ? <img src={x.image} alt={x.name} /> : <span className="ph">🌱</span>}
          <div className="grow"><h4>{x.name}</h4>
            <p><b style={{ color: "#065f46" }}>{inr(x.price)}</b> {x.mrp > x.price && <s>{inr(x.mrp)}</s>} · 100g · {x.category}</p>
            <p><span className={"tag " + (x.live ? "pillLive" : "pillHidden")}>{x.live ? "🟢 Live" : "⚪ Hidden"}</span>{" "}
              <span className={"tag " + (x.stock === 0 ? "pillOut" : x.stock <= 5 ? "pillLow" : "pillLive")}>{x.stock === 0 ? "Sold out" : x.stock <= 5 ? "Low stock · " + x.stock : "Stock · " + x.stock}</span></p>
          </div>
          <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
            <button className={btn + " btnGhost smallBtn"} onClick={() => { setP(x); window.scrollTo({ top: 0, behavior: "smooth" }); }}>✏️ Edit</button>
            <button className={btn + " btnGhost smallBtn"} onClick={() => act({ action: "productSave", product: { ...x, live: !x.live } })}>{x.live ? "Hide" : "Show live"}</button>
            <button className={btn + " btnDanger smallBtn"} onClick={() => confirm("Delete " + x.name + "?") && act({ action: "productDelete", id: x.id })}>Delete</button>
          </div>
        </div>)}
      </>}
      {section === "orders" && <>
        <section className="adminCard"><h3>📦 Orders ({admin.orders.length})</h3><p className="sub">Status flow: harvesting → out for delivery → delivered. Cancel panna stock return aagum. UPI-na bank app-la UTR + amount check pannitu Mark paid.</p></section>
        {!admin.orders.length && <div className="empty" style={{ marginTop: 16 }}><span className="big">📦</span><p style={{ color: "#52705e", fontWeight: 700 }}>Innum orders varala bro.</p></div>}
        {admin.orders.map(orderCard)}
      </>}
      {section === "settings" && <>
        <section className="adminCard"><h3>⚙️ Store settings</h3><p className="sub">Change pannitu kandippa Save settings click pannunga.</p>
          <div className="setGroup"><h4 style={{ margin: "14px 0 2px" }}>🚚 Delivery</h4>
            <div className="formGrid">
              <F label="Delivery charge ₹" hint="Suggestion: ₹49"><input className={inp} type="number" placeholder="49" value={s.delivery || ""} onChange={e => setS({ ...s, delivery: e.target.value })} /></F>
              <F label="Free delivery above ₹" hint="Suggestion: ₹499 — periya order varaikum"><input className={inp} type="number" placeholder="499" value={s.freeAbove || ""} onChange={e => setS({ ...s, freeAbove: e.target.value })} /></F>
            </div>
          </div>
          <div className="setGroup"><h4 style={{ margin: "14px 0 2px" }}>📱 Direct UPI QR payment</h4>
            <div className="formGrid">
              <F label="UPI ID" hint="Exact-a type pannunga — oru letter thappu-na QR fail aagum. First ₹1 test order pannunga."><input className={inp} placeholder="e.g. emerald@okhdfcbank" value={s.upiId || ""} onChange={e => setS({ ...s, upiId: e.target.value })} /></F>
              <F label="Payee name" hint="Customer UPI app-la theriyura peru"><input className={inp} placeholder="Emerald Microgreen Private Limited" value={s.payee || ""} onChange={e => setS({ ...s, payee: e.target.value })} /></F>
            </div>
          </div>
          <div className="setGroup"><h4 style={{ margin: "14px 0 2px" }}>💳 Online payment link (optional)</h4>
            <F label="Razorpay Payment Link" hint="Irundha paste pannunga. Illana empty vechudunga — COD + UPI QR podhum."><input className={inp} placeholder="https://rzp.io/…" value={s.paymentLink || ""} onChange={e => setS({ ...s, paymentLink: e.target.value })} /></F>
          </div>
          <button className={btn + " ctaBig"} onClick={() => act({ action: "settingsSave", settings: s })}>Save settings ✅</button>
        </section>
        <section className="dangerZone"><h3>⚠️ Handover &amp; testing — danger zone</h3>
          <p style={{ color: "#7f1d1d", fontWeight: 600 }}>Clear panna orders/products permanent-a delete aagum. Admin account mattum safe. Confirm panna <b>CLEAR</b> type pannunga.</p>
          <Clear act={act} inp={inp} btn={btn} F={F} />
        </section>
      </>}
    </div>
  </div>;
}
function Clear({ act, inp, btn, F }: any) { const [c, setC] = useState(""); return <div>
  <F label="Type CLEAR to confirm"><input className={inp} style={{ maxWidth: 280 }} value={c} onChange={e => setC(e.target.value)} placeholder="CLEAR" /></F>
  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{[["orders", "Clear all orders"], ["products", "Delete all products"], ["all", "Clear everything"]].map(([w, label]) => <button key={w} className={btn + " btnDanger smallBtn"} disabled={c !== "CLEAR"} onClick={() => act({ action: "clear", what: w, confirm: c })}>{label}</button>)}</div>
</div>; }
