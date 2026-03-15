const fs = require('fs');
let c = fs.readFileSync('index.html', 'utf8');

// ── FIX 1: ngrok header on track fetch ──
c = c.replace("}/track`);","}/track`, {headers: {'ngrok-skip-browser-warning': '1'}});");

// ── FIX 2: ngrok header on orders fetch ──
c = c.replace(
  "headers: { 'Authorization': 'Bearer ' + token }",
  "headers: { 'Authorization': 'Bearer ' + token, 'ngrok-skip-browser-warning': '1' }"
);

// ── FIX 3: currency in order history ──
c = c.replace(
  "const money = cents => '$' + (cents / 100).toFixed(2);",
  "const money = cents => 'Rs.' + Math.round((cents / 100) * 279.30).toLocaleString('en-PK');"
);

// ── FIX 4: track order item name ──
c = c.replace(
  "order.totalCents = order.total * 100;",
  "order.totalCents = order.total * 100;\n          if (!order.itemName && order.item) order.itemName = order.item;\n          if (!order.qty) order.qty = 1;"
);

// ── FIX 5: track order price ──
c = c.replace(
  "Qty: ${order.qty} \u00b7 ${money(order.totalCents)} total",
  "Qty: ${order.qty} \u00b7 Rs.${Math.round(order.total * 279.30).toLocaleString('en-PK')} total"
);

// ── FIX 6: WhatsApp total ──
c = c.replace("*Total:* $${totalStr}","*Total:* Rs.${Math.round(parseFloat(totalStr) * 279.30).toLocaleString('en-PK')}");

// ── FIX 7: Product card prices ──
c = c.replace(
  '<div class="pcard-price">$${p.p.toFixed(2)} <small>/ pc</small></div>',
  '<div class="pcard-price">Rs.${Math.round(p.p * 279.30).toLocaleString(\'en-PK\')} <small>/ pc</small></div>'
);

// ── FIX 8: Cart item prices ──
c = c.replace(
  '<div class="ci-meta">$${p.p.toFixed(2)} \u00b7 MOQ: ${p.moq} pcs \u00b7 \u2b50 ${p.r}</div>',
  '<div class="ci-meta">Rs.${Math.round(p.p * 279.30).toLocaleString(\'en-PK\')} \u00b7 MOQ: ${p.moq} pcs \u00b7 \u2b50 ${p.r}</div>'
);

// ── FIX 9: Track step SVG icons ──
c = c.replace(`{ key: 'placed',     label: 'Order Placed',     icon: '\uD83D\uDCCB'`,`{ key: 'placed', label: 'Order Placed', icon: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>'`);
c = c.replace(`{ key: 'processing', label: 'Processing',       icon: '\u2699\uFE0F'`,`{ key: 'processing', label: 'Processing', icon: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>'`);
c = c.replace(`{ key: 'shipped',    label: 'Shipped',          icon: '\uD83D\uDE9A'`,`{ key: 'shipped', label: 'Shipped', icon: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>'`);
c = c.replace(`{ key: 'delivered',  label: 'Delivered',        icon: '\u2705'`,`{ key: 'delivered', label: 'Delivered', icon: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>'`);

// ── FIX 10: Order success popup ──
c = c.replace(
  `// Close modal, open WhatsApp, clear cart
          _('payMod').classList.remove('on');
          window.open('https://wa.me/923334669188?text=' + msg, '_blank');
          toast('Order Placed!', 'Added to your order history \u2705', '\uD83C\uDF89');`,
  `_('payMod').classList.remove('on');
          window.open('https://wa.me/923334669188?text=' + msg, '_blank');
          const pkrTotal = Math.round((realTotal / 100) * 279.30).toLocaleString('en-PK');
          document.body.insertAdjacentHTML('beforeend', \`<div id="orderSuccessMod" onclick="if(event.target===this)this.remove()" style="position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px"><div style="background:#fff;border-radius:16px;padding:36px 28px;max-width:400px;width:100%;text-align:center;box-shadow:0 24px 64px rgba(0,0,0,.3)"><div style="width:68px;height:68px;background:#f0fdf4;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 18px"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg></div><h2 style="font-size:1.35rem;font-weight:800;margin-bottom:8px;color:#111">Order Placed!</h2><p style="color:#666;font-size:.88rem;margin-bottom:18px">Your order has been received successfully.</p><div style="background:#faf9f7;border:1px solid #e8e2d9;border-radius:10px;padding:14px;margin-bottom:12px"><div style="font-size:.7rem;color:#999;font-weight:600;text-transform:uppercase;letter-spacing:.08em;margin-bottom:4px">Order ID</div><div style="font-size:1.15rem;font-weight:800;color:#b8860b;font-family:monospace">\${orderIds}</div></div><div style="background:#faf9f7;border:1px solid #e8e2d9;border-radius:10px;padding:12px;margin-bottom:20px"><div style="font-size:.7rem;color:#999;font-weight:600;text-transform:uppercase;letter-spacing:.08em;margin-bottom:4px">Total</div><div style="font-size:1.05rem;font-weight:700;color:#111">Rs.\${pkrTotal}</div></div><button onclick="document.getElementById('orderSuccessMod').remove()" style="width:100%;background:#b8860b;color:#fff;border:none;border-radius:8px;padding:13px;font-size:.92rem;font-weight:700;cursor:pointer">Got it!</button></div></div>\`);
          toast('Order Placed!', 'Added to your order history \u2705', '\uD83C\uDF89');`
);

// ── FIX 11: LOADER — inject new CSS + HTML via override ──
// Add new loader styles at end of <style> block
const newLoaderOverride = `
    /* ── LOADER OVERRIDE ── */
    #loader {
      background: #0c0800 !important;
      overflow: hidden !important;
      transition: opacity 1s ease, transform 1s cubic-bezier(.76,0,.24,1) !important;
    }
    #loader::before {
      content: '' !important;
      position: absolute !important;
      inset: -100% !important;
      background: conic-gradient(from 0deg at 50% 50%, #1a0800 0%, #2d1500 25%, #0c0800 50%, #1a0800 75%, #2d1500 100%) !important;
      animation: loaderSpin 10s linear infinite !important;
      opacity: 0.5 !important;
    }
    #loader::after {
      content: '' !important;
      position: absolute !important;
      inset: 0 !important;
      background: radial-gradient(ellipse 70% 60% at 50% 50%, rgba(184,134,11,.18) 0%, transparent 65%) !important;
      animation: loaderPulse2 3s ease-in-out infinite alternate !important;
    }
    @keyframes loaderSpin { to { transform: rotate(360deg); } }
    @keyframes loaderPulse2 {
      from { opacity: .4; transform: scale(.9); }
      to { opacity: 1; transform: scale(1.1); }
    }
    #loader.done { opacity: 0 !important; pointer-events: none !important; transform: scale(1.08) !important; }
    
    .loader-logo {
      font-size: clamp(2.8rem, 9vw, 5.5rem) !important;
      letter-spacing: clamp(5px, 2vw, 12px) !important;
      position: relative !important;
      overflow: visible !important;
    }
    .loader-logo::after {
      content: '' !important;
      position: absolute !important;
      top: 0 !important; left: -100% !important;
      width: 50% !important; height: 100% !important;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,.2), transparent) !important;
      animation: logoShimmer 2.5s ease 1s infinite !important;
    }
    @keyframes logoShimmer { 0% { left: -100%; } 100% { left: 200%; } }
    
    .loader-logo span {
      animation: letterIn2 .7s cubic-bezier(.34,1.56,.64,1) both !important;
      text-shadow: 0 0 40px rgba(184,134,11,.6), 0 0 80px rgba(184,134,11,.2) !important;
    }
    @keyframes letterIn2 {
      from { opacity: 0; transform: translateY(50px) scale(.8); filter: blur(6px); }
      to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
    }
    
    .loader-bar { width: 200px !important; height: 3px !important; border-radius: 99px !important; background: rgba(255,255,255,.07) !important; margin-top: 36px !important; }
    .loader-bar-fill {
      background: linear-gradient(90deg, #b8860b, #f0c040, #b8860b) !important;
      background-size: 200% !important;
      box-shadow: 0 0 15px rgba(184,134,11,1) !important;
      animation: loadFill2 2.2s cubic-bezier(.4,0,.2,1) .2s forwards, barShimmer 1.5s linear 1s infinite !important;
      width: 0 !important;
    }
    @keyframes loadFill2 { to { width: 100%; } }
    @keyframes barShimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
    
    .loader-tag { 
      color: rgba(255,255,255,.3) !important; 
      letter-spacing: .3em !important;
      margin-top: 18px !important;
      animation: fadeUp2 .6s ease 1s both !important;
    }
    @keyframes fadeUp2 {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* Particles */
    .lp { position: absolute; border-radius: 50%; background: rgba(184,134,11,.5); animation: pfloat linear infinite; }
    @keyframes pfloat {
      0% { transform: translateY(110vh) translateX(0); opacity: 0; }
      5% { opacity: 1; }
      95% { opacity: 1; }
      100% { transform: translateY(-10vh) translateX(30px); opacity: 0; }
    }

    /* Rings */
    .loader-ring { 
      position: absolute !important;
      border-radius: 50% !important;
      border: 1px solid rgba(184,134,11,.12) !important;
      animation: ringPulse2 2.5s ease-in-out infinite !important;
    }
    @keyframes ringPulse2 {
      0%, 100% { transform: translate(-50%,-50%) scale(1); opacity: .4; }
      50% { transform: translate(-50%,-50%) scale(1.06); opacity: 1; }
    }
`;

c = c.replace('</style>\n  <link', newLoaderOverride + '\n    </style>\n  <link');

// ── Update loader HTML ──
c = c.replace(
  `  <div id="loader">
    <div class="loader-logo">
      <span>R</span><span>T</span><span>-</span><span>S</span><span>T</span><span>O</span><span>R</span><span>E</span>
    </div>
    <div class="loader-bar">
      <div class="loader-bar-fill"></div>
    </div>
    <div class="loader-tag">Global B2B Wholesale</div>
  </div>`,
  `  <div id="loader">
    <div class="loader-logo">
      <span>R</span><span>T</span><span>-</span><span>S</span><span>T</span><span>O</span><span>R</span><span>E</span>
    </div>
    <div class="loader-bar"><div class="loader-bar-fill"></div></div>
    <div class="loader-tag">Global B2B Wholesale</div>
  </div>`
);

// ── Add particle + ring JS ──
c = c.replace(
  `window.addEventListener('load', () => {
      setTimeout(() => {
        _('loader').classList.add('done');
        setTimeout(() => _('loader').remove(), 800);
      }, 1800);
    });`,
  `// Loader particles & rings
    (function(){
      const loader = document.getElementById('loader');
      if (!loader) return;
      // Particles
      for (let i = 0; i < 20; i++) {
        const p = document.createElement('div');
        p.className = 'lp';
        const size = 1.5 + Math.random() * 2.5;
        p.style.cssText = 'left:' + (Math.random()*100) + '%;width:' + size + 'px;height:' + size + 'px;animation-duration:' + (5+Math.random()*6) + 's;animation-delay:' + (Math.random()*4) + 's;';
        loader.appendChild(p);
      }
      // Rings
      [280,380,480].forEach((size, i) => {
        const r = document.createElement('div');
        r.className = 'loader-ring';
        r.style.cssText = 'width:'+size+'px;height:'+size+'px;left:50%;top:50%;margin-left:-'+(size/2)+'px;margin-top:-'+(size/2)+'px;animation-delay:'+(i*0.4)+'s;';
        loader.appendChild(r);
      });
    })();

    window.addEventListener('load', () => {
      setTimeout(() => {
        _('loader').classList.add('done');
        setTimeout(() => _('loader').remove(), 700);
      }, 2800);
    });`
);

// ── Mobile CSS ──
const mobileCSS = `
    @media(max-width:480px) {
      body, html { overflow-x: hidden !important; }
      * { box-sizing: border-box !important; }
      .wrap { padding: 0 12px !important; }
      .nav-row { flex-wrap: nowrap !important; gap: 4px !important; }
      .brand { font-size: .95rem !important; flex-shrink: 0 !important; }
      .brand-sq { width: 30px !important; height: 30px !important; }
      .nav-search { display: none !important; }
      .nav-acts { gap: 3px !important; flex-shrink: 0 !important; }
      .nbtn { width: 30px !important; height: 30px !important; min-width: 30px !important; }
      #trackNavBtn { padding: 0 !important; width: 30px !important; font-size: 0 !important; letter-spacing: 0 !important; }
      #trackNavBtn svg { display: block !important; margin: auto !important; }
      .hero-title { font-size: clamp(2rem, 10vw, 3rem) !important; }
      .pgrid { grid-template-columns: repeat(2, 1fr) !important; gap: 8px !important; }
      .pcard-thumb { height: 110px !important; }
      .pcard-title { font-size: .75rem !important; }
      .pcard-price { font-size: 1.1rem !important; }
      .drawer { width: 100% !important; max-width: 100% !important; border-radius: 20px 20px 0 0 !important; }
      .modal-bd { align-items: flex-end !important; }
      .cmodal { width: calc(100% - 24px) !important; }
      .sec-ttl { font-size: clamp(1.6rem, 7vw, 2.5rem) !important; }
      .foot-inner { grid-template-columns: 1fr !important; }
    }`;
c = c.replace('</style>\n  <link', mobileCSS + '\n    </style>\n  <link');

fs.writeFileSync('index.html', c);
console.log('Done! All fixes applied.');
