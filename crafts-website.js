// ============================================================
//  DOLA AI CRAFTS — Full Website Builder (single JS file)
//  All HTML structure, CSS styles, and content created here.
// ============================================================

(function () {

  // ── 1. INJECT GOOGLE FONTS ──────────────────────────────────
  const fontLink = document.createElement('link');
  fontLink.rel = 'stylesheet';
  fontLink.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Lato:wght@300;400;700&family=Dancing+Script:wght@500;700&display=swap';
  document.head.appendChild(fontLink);

  // ── 2. INJECT ALL CSS ──────────────────────────────────────
  const style = document.createElement('style');
  style.textContent = `
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --cream:      #faf7f2;
      --blush:      #f0ddd8;
      --sage:       #a8b89a;
      --lavender:   #c8b8d8;
      --dusty-rose: #c9857a;
      --deep-green: #4a6741;
      --charcoal:   #3a3535;
      --white:      #ffffff;
      --card-shadow: 0 8px 32px rgba(80,60,60,0.13);
      --transition: 0.35s cubic-bezier(.4,0,.2,1);
    }

    html { scroll-behavior: smooth; }

    body {
      font-family: 'Lato', sans-serif;
      background-color: var(--cream);
      color: var(--charcoal);
      overflow-x: hidden;
    }

    /* ── NAV ── */
    nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      display: flex; align-items: center; justify-content: space-between;
      padding: 18px 48px;
      background: rgba(250,247,242,0.88);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid rgba(200,184,216,0.3);
      transition: box-shadow var(--transition);
    }
    nav.scrolled { box-shadow: 0 4px 24px rgba(100,80,80,0.10); }

    .nav-logo {
      font-family: 'Dancing Script', cursive;
      font-size: 1.9rem;
      color: var(--dusty-rose);
      text-decoration: none;
      letter-spacing: 0.02em;
    }
    .nav-logo span { color: var(--deep-green); }

    .nav-links {
      display: flex; gap: 36px; list-style: none;
    }
    .nav-links a {
      font-family: 'Lato', sans-serif;
      font-weight: 300;
      font-size: 0.88rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--charcoal);
      text-decoration: none;
      position: relative;
      transition: color var(--transition);
    }
    .nav-links a::after {
      content: '';
      position: absolute; bottom: -3px; left: 0; right: 0; height: 1px;
      background: var(--dusty-rose);
      transform: scaleX(0); transform-origin: left;
      transition: transform var(--transition);
    }
    .nav-links a:hover { color: var(--dusty-rose); }
    .nav-links a:hover::after { transform: scaleX(1); }

    .nav-cart {
      background: var(--dusty-rose); color: white;
      border: none; border-radius: 50px;
      padding: 10px 26px;
      font-family: 'Lato', sans-serif;
      font-size: 0.82rem; font-weight: 700;
      letter-spacing: 0.1em; text-transform: uppercase;
      cursor: pointer;
      transition: background var(--transition), transform var(--transition);
    }
    .nav-cart:hover { background: var(--deep-green); transform: translateY(-1px); }

    /* ── HERO ── */
    .hero {
      min-height: 100vh;
      display: grid; grid-template-columns: 1fr 1fr;
      align-items: center;
      padding: 100px 48px 60px;
      gap: 60px;
      position: relative;
      overflow: hidden;
    }
    .hero::before {
      content: '';
      position: absolute; inset: 0;
      background: radial-gradient(ellipse 70% 60% at 80% 40%, rgba(200,184,216,0.25) 0%, transparent 70%),
                  radial-gradient(ellipse 50% 50% at 20% 70%, rgba(168,184,154,0.2) 0%, transparent 70%);
      pointer-events: none;
    }

    .hero-text { position: relative; }
    .hero-eyebrow {
      font-family: 'Lato', sans-serif;
      font-weight: 300; font-size: 0.78rem;
      letter-spacing: 0.25em; text-transform: uppercase;
      color: var(--sage);
      margin-bottom: 18px;
      opacity: 0; animation: fadeUp 0.8s 0.2s forwards;
    }
    .hero-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(3rem, 5vw, 4.8rem);
      font-weight: 300; line-height: 1.12;
      color: var(--charcoal);
      margin-bottom: 24px;
      opacity: 0; animation: fadeUp 0.8s 0.4s forwards;
    }
    .hero-title em {
      font-style: italic; color: var(--dusty-rose);
    }
    .hero-sub {
      font-family: 'Lato', sans-serif;
      font-weight: 300; font-size: 1.05rem;
      line-height: 1.7; color: #6a5f5f;
      max-width: 440px;
      margin-bottom: 40px;
      opacity: 0; animation: fadeUp 0.8s 0.6s forwards;
    }
    .hero-ctas {
      display: flex; gap: 16px; flex-wrap: wrap;
      opacity: 0; animation: fadeUp 0.8s 0.8s forwards;
    }
    .btn-primary {
      background: var(--dusty-rose); color: white;
      border: none; border-radius: 50px;
      padding: 14px 36px;
      font-family: 'Lato', sans-serif; font-weight: 700;
      font-size: 0.85rem; letter-spacing: 0.1em; text-transform: uppercase;
      cursor: pointer;
      transition: background var(--transition), transform var(--transition), box-shadow var(--transition);
      box-shadow: 0 4px 20px rgba(201,133,122,0.35);
    }
    .btn-primary:hover {
      background: #b8706a; transform: translateY(-2px);
      box-shadow: 0 8px 30px rgba(201,133,122,0.45);
    }
    .btn-secondary {
      background: transparent; color: var(--deep-green);
      border: 1.5px solid var(--deep-green); border-radius: 50px;
      padding: 13px 34px;
      font-family: 'Lato', sans-serif; font-weight: 400;
      font-size: 0.85rem; letter-spacing: 0.1em; text-transform: uppercase;
      cursor: pointer;
      transition: background var(--transition), color var(--transition), transform var(--transition);
    }
    .btn-secondary:hover {
      background: var(--deep-green); color: white; transform: translateY(-2px);
    }

    /* hero card gallery */
    .hero-gallery {
      position: relative; height: 560px;
      opacity: 0; animation: fadeIn 1.2s 0.5s forwards;
    }
    .hero-gallery .card-img {
      position: absolute; border-radius: 16px;
      box-shadow: var(--card-shadow);
      overflow: hidden;
      transition: transform 0.5s ease, box-shadow 0.5s ease;
    }
    .hero-gallery .card-img:hover {
      transform: translateY(-8px) rotate(0deg) !important;
      box-shadow: 0 20px 50px rgba(80,60,60,0.22);
      z-index: 10;
    }
    .hero-gallery .card-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .hero-gallery .ci-1 { width: 240px; height: 320px; top: 20px; left: 20px; transform: rotate(-4deg); z-index: 3; }
    .hero-gallery .ci-2 { width: 220px; height: 300px; top: 60px; left: 200px; transform: rotate(3deg); z-index: 2; }
    .hero-gallery .ci-3 { width: 200px; height: 270px; top: 220px; left: 60px; transform: rotate(2deg); z-index: 4; }
    .hero-gallery .ci-4 { width: 180px; height: 240px; top: 240px; left: 270px; transform: rotate(-3deg); z-index: 1; }

    /* decorative petal blobs */
    .blob {
      position: absolute; border-radius: 50%;
      pointer-events: none; opacity: 0.18; filter: blur(40px);
    }
    .blob-1 { width: 350px; height: 350px; background: var(--lavender); top: -80px; right: -80px; }
    .blob-2 { width: 250px; height: 250px; background: var(--blush); bottom: 40px; left: -60px; }

    /* ── SECTION GENERIC ── */
    section { padding: 100px 48px; }

    .section-label {
      font-family: 'Lato', sans-serif; font-weight: 300;
      font-size: 0.72rem; letter-spacing: 0.3em; text-transform: uppercase;
      color: var(--sage); margin-bottom: 12px;
    }
    .section-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(2rem, 3.5vw, 2.8rem);
      font-weight: 300; line-height: 1.2;
    }
    .section-title em { font-style: italic; color: var(--dusty-rose); }
    .section-intro {
      font-family: 'Lato', sans-serif; font-weight: 300;
      font-size: 1rem; line-height: 1.75; color: #6a5f5f;
      max-width: 520px; margin-top: 14px;
    }

    /* ── CATEGORIES ── */
    #categories { background: var(--white); }
    .cat-header { margin-bottom: 56px; }
    .cat-grid {
      display: grid; grid-template-columns: repeat(4, 1fr);
      gap: 24px;
    }
    .cat-card {
      border-radius: 20px; overflow: hidden;
      position: relative; cursor: pointer;
      transition: transform var(--transition), box-shadow var(--transition);
      box-shadow: 0 4px 18px rgba(80,60,60,0.09);
    }
    .cat-card:hover { transform: translateY(-6px); box-shadow: var(--card-shadow); }
    .cat-card-img {
      width: 100%; aspect-ratio: 3/4;
      object-fit: cover; display: block;
      transition: transform 0.5s ease;
    }
    .cat-card:hover .cat-card-img { transform: scale(1.05); }
    .cat-card-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(to top, rgba(58,53,53,0.65) 0%, transparent 55%);
      display: flex; flex-direction: column;
      justify-content: flex-end; padding: 24px;
    }
    .cat-name {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.4rem; font-weight: 400;
      color: white; line-height: 1.2;
    }
    .cat-count {
      font-family: 'Lato', sans-serif; font-weight: 300;
      font-size: 0.78rem; letter-spacing: 0.1em;
      color: rgba(255,255,255,0.75); margin-top: 4px;
    }

    /* ── FEATURED PRODUCTS ── */
    #featured { background: var(--cream); }
    .feat-header {
      display: flex; align-items: flex-end;
      justify-content: space-between; margin-bottom: 56px;
    }
    .feat-link {
      font-family: 'Lato', sans-serif; font-weight: 400;
      font-size: 0.82rem; letter-spacing: 0.1em;
      text-transform: uppercase; color: var(--dusty-rose);
      text-decoration: none;
      display: flex; align-items: center; gap: 8px;
      transition: gap var(--transition);
    }
    .feat-link:hover { gap: 14px; }
    .feat-link::after { content: '→'; }

    .products-grid {
      display: grid; grid-template-columns: repeat(4, 1fr);
      gap: 28px;
    }
    .product-card {
      background: white; border-radius: 18px;
      overflow: hidden;
      box-shadow: 0 2px 14px rgba(80,60,60,0.07);
      transition: transform var(--transition), box-shadow var(--transition);
      cursor: pointer;
    }
    .product-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 14px 40px rgba(80,60,60,0.15);
    }
    .product-img-wrap {
      position: relative; overflow: hidden;
      aspect-ratio: 3/4;
    }
    .product-img-wrap img {
      width: 100%; height: 100%; object-fit: cover;
      transition: transform 0.5s ease;
    }
    .product-card:hover .product-img-wrap img { transform: scale(1.06); }
    .product-badge {
      position: absolute; top: 14px; left: 14px;
      background: var(--dusty-rose); color: white;
      font-family: 'Lato', sans-serif; font-size: 0.68rem;
      font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
      padding: 4px 12px; border-radius: 20px;
    }
    .product-wish {
      position: absolute; top: 12px; right: 12px;
      width: 34px; height: 34px; border-radius: 50%;
      background: white; border: none; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      font-size: 1rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.12);
      transition: transform var(--transition), background var(--transition);
    }
    .product-wish:hover { transform: scale(1.15); background: var(--blush); }

    .product-info { padding: 18px 20px 22px; }
    .product-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.1rem; font-weight: 400;
      color: var(--charcoal); margin-bottom: 6px;
      line-height: 1.3;
    }
    .product-sub {
      font-family: 'Lato', sans-serif; font-weight: 300;
      font-size: 0.78rem; color: #999; margin-bottom: 14px;
    }
    .product-footer {
      display: flex; align-items: center; justify-content: space-between;
    }
    .product-price {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.25rem; font-weight: 600;
      color: var(--dusty-rose);
    }
    .add-to-bag {
      background: var(--sage); color: white;
      border: none; border-radius: 30px;
      padding: 8px 18px;
      font-family: 'Lato', sans-serif; font-size: 0.72rem;
      font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
      cursor: pointer;
      transition: background var(--transition), transform var(--transition);
    }
    .add-to-bag:hover { background: var(--deep-green); transform: scale(1.04); }

    /* ── CRAFT STORY BANNER ── */
    #story {
      background: var(--deep-green);
      padding: 80px 48px;
      display: grid; grid-template-columns: 1fr 1fr;
      gap: 80px; align-items: center;
    }
    .story-text .section-label { color: rgba(200,220,190,0.7); }
    .story-text .section-title { color: white; }
    .story-text .section-title em { color: #c8e8b0; }
    .story-text .section-intro { color: rgba(255,255,255,0.75); max-width: 460px; }
    .story-stats {
      display: grid; grid-template-columns: 1fr 1fr;
      gap: 32px; margin-top: 48px;
    }
    .stat { border-left: 2px solid rgba(200,216,190,0.4); padding-left: 20px; }
    .stat-num {
      font-family: 'Cormorant Garamond', serif;
      font-size: 2.6rem; font-weight: 300; color: white; line-height: 1;
    }
    .stat-label {
      font-family: 'Lato', sans-serif; font-weight: 300;
      font-size: 0.8rem; color: rgba(255,255,255,0.6);
      letter-spacing: 0.08em; margin-top: 6px;
    }
    .story-img-collage {
      display: grid; grid-template-columns: 1fr 1fr;
      grid-template-rows: 220px 220px;
      gap: 16px;
    }
    .collage-img {
      border-radius: 14px; overflow: hidden;
    }
    .collage-img img { width: 100%; height: 100%; object-fit: cover; }
    .collage-img:first-child { grid-row: 1 / 3; border-radius: 14px; }

    /* ── TESTIMONIALS ── */
    #testimonials { background: var(--blush); }
    .test-header { text-align: center; margin-bottom: 56px; }
    .test-header .section-intro { margin: 14px auto 0; }
    .test-grid {
      display: grid; grid-template-columns: repeat(3, 1fr);
      gap: 28px;
    }
    .test-card {
      background: white; border-radius: 20px;
      padding: 36px 30px;
      box-shadow: 0 2px 14px rgba(80,60,60,0.06);
      position: relative;
    }
    .test-quote {
      font-size: 3rem; color: var(--lavender); line-height: 1;
      font-family: 'Cormorant Garamond', serif;
      position: absolute; top: 20px; left: 26px;
    }
    .test-text {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.12rem; font-style: italic;
      line-height: 1.7; color: var(--charcoal);
      margin-top: 32px; margin-bottom: 24px;
    }
    .test-author {
      display: flex; align-items: center; gap: 14px;
    }
    .test-avatar {
      width: 42px; height: 42px; border-radius: 50%;
      background: var(--lavender);
      display: flex; align-items: center; justify-content: center;
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.2rem; color: white; font-weight: 600;
    }
    .test-name {
      font-family: 'Lato', sans-serif; font-weight: 700;
      font-size: 0.85rem; color: var(--charcoal);
    }
    .test-loc {
      font-family: 'Lato', sans-serif; font-weight: 300;
      font-size: 0.75rem; color: #aaa;
    }
    .stars { color: #e8a87c; font-size: 0.8rem; margin-bottom: 8px; }

    /* ── NEWSLETTER ── */
    #newsletter {
      background: var(--cream); text-align: center;
      padding: 100px 48px;
    }
    .newsletter-wrap { max-width: 560px; margin: 0 auto; }
    .newsletter-wrap .section-title { margin-bottom: 14px; }
    .newsletter-wrap .section-intro { margin: 0 auto 36px; text-align: center; }
    .email-form {
      display: flex; gap: 12px; max-width: 460px; margin: 0 auto;
    }
    .email-input {
      flex: 1;
      border: 1.5px solid rgba(200,184,216,0.6);
      border-radius: 50px; padding: 13px 22px;
      font-family: 'Lato', sans-serif; font-size: 0.9rem;
      background: white; color: var(--charcoal);
      outline: none;
      transition: border-color var(--transition);
    }
    .email-input:focus { border-color: var(--dusty-rose); }
    .email-input::placeholder { color: #bbb; }

    /* ── FOOTER ── */
    footer {
      background: var(--charcoal); color: rgba(255,255,255,0.7);
      padding: 70px 48px 36px;
    }
    .footer-grid {
      display: grid; grid-template-columns: 2fr 1fr 1fr 1fr;
      gap: 48px; margin-bottom: 56px;
    }
    .footer-brand .nav-logo { display: block; margin-bottom: 16px; }
    .footer-desc {
      font-family: 'Lato', sans-serif; font-weight: 300;
      font-size: 0.9rem; line-height: 1.7;
      color: rgba(255,255,255,0.55);
    }
    .footer-col h4 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1rem; font-weight: 600;
      color: white; margin-bottom: 18px; letter-spacing: 0.04em;
    }
    .footer-col ul { list-style: none; }
    .footer-col li { margin-bottom: 10px; }
    .footer-col a {
      font-family: 'Lato', sans-serif; font-weight: 300;
      font-size: 0.85rem; color: rgba(255,255,255,0.55);
      text-decoration: none;
      transition: color var(--transition);
    }
    .footer-col a:hover { color: var(--blush); }
    .footer-bottom {
      border-top: 1px solid rgba(255,255,255,0.1);
      padding-top: 28px;
      display: flex; align-items: center; justify-content: space-between;
    }
    .footer-copy {
      font-family: 'Lato', sans-serif; font-size: 0.78rem;
      font-weight: 300; color: rgba(255,255,255,0.35);
    }
    .social-links { display: flex; gap: 16px; }
    .social-btn {
      width: 36px; height: 36px; border-radius: 50%;
      border: 1px solid rgba(255,255,255,0.2);
      display: flex; align-items: center; justify-content: center;
      color: rgba(255,255,255,0.5); text-decoration: none;
      font-size: 0.85rem;
      transition: background var(--transition), color var(--transition), border-color var(--transition);
    }
    .social-btn:hover {
      background: var(--dusty-rose); color: white;
      border-color: var(--dusty-rose);
    }

    /* ── ANIMATIONS ── */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(28px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; } to { opacity: 1; }
    }

    /* ── RESPONSIVE (basic) ── */
    @media (max-width: 1024px) {
      .cat-grid, .products-grid { grid-template-columns: repeat(2, 1fr); }
      .hero { grid-template-columns: 1fr; min-height: auto; padding-top: 120px; }
      .hero-gallery { height: 420px; }
      #story { grid-template-columns: 1fr; }
      .test-grid { grid-template-columns: 1fr 1fr; }
      .footer-grid { grid-template-columns: 1fr 1fr; gap: 36px; }
    }
    @media (max-width: 640px) {
      nav { padding: 14px 24px; }
      section, #story { padding: 70px 24px; }
      .cat-grid, .products-grid, .test-grid { grid-template-columns: 1fr; }
      .feat-header { flex-direction: column; gap: 16px; align-items: flex-start; }
      .footer-grid { grid-template-columns: 1fr; }
      .email-form { flex-direction: column; }
      .nav-links { display: none; }
    }
  `;
  document.head.appendChild(style);

  // ── 3. DATA ─────────────────────────────────────────────────
  const CARDS = [
    { img: '5019.jpg', title: 'Lily Garden Sympathy', sub: 'Sympathy & Thinking of You', price: '£3.95', badge: 'Bestseller' },
    { img: '5018.jpg', title: 'Hydrangea Thinking of You', sub: 'Sympathy & Thinking of You', price: '£3.95', badge: 'New In' },
    { img: '5160.jpg', title: 'Blue Rose Happy Birthday', sub: 'Birthday Collection', price: '£3.50', badge: null },
    { img: '5161.jpg', title: 'Wellies Birthday', sub: 'Birthday Collection', price: '£3.50', badge: 'Handmade' },
  ];

  const CATEGORIES = [
    { img: '5019.jpg', name: 'Sympathy', count: '24 designs' },
    { img: '5018.jpg', name: 'Thinking of You', count: '18 designs' },
    { img: '5160.jpg', name: 'Birthday', count: '36 designs' },
    { img: '5161.jpg', name: 'Seasonal', count: '20 designs' },
  ];

  const TESTIMONIALS = [
    { text: 'The lily sympathy card was absolutely beautiful — the recipient was deeply moved. Will order again.', name: 'Margaret T.', loc: 'Hampshire', init: 'M' },
    { text: 'Gorgeous hydrangea design, printed on lovely thick card. Arrived beautifully packaged. Highly recommend!', name: 'Sarah B.', loc: 'Surrey', init: 'S' },
    { text: 'The birthday cards are so cheerful and unique. Nothing like the generic ones in the shops!', name: 'Janet H.', loc: 'Dorset', init: 'J' },
  ];

  // ── 4. HELPERS ──────────────────────────────────────────────
  function el(tag, cls, attrs) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (attrs) Object.entries(attrs).forEach(([k, v]) => {
      if (k === 'html') e.innerHTML = v;
      else if (k === 'text') e.textContent = v;
      else e.setAttribute(k, v);
    });
    return e;
  }
  function img(src, alt) {
    const i = el('img', null, { src, alt: alt || '' });
    i.style.cssText = 'display:block;width:100%;height:100%;object-fit:cover;';
    return i;
  }

  // ── 5. BUILD DOCUMENT ───────────────────────────────────────
  document.documentElement.lang = 'en';
  document.head.appendChild(Object.assign(el('meta'), { charset: 'UTF-8' }));
  document.head.appendChild(Object.assign(el('meta'), {
    name: 'viewport', content: 'width=device-width,initial-scale=1'
  }));
  const titleEl = el('title'); titleEl.textContent = 'Dola AI Crafts — Handcrafted Greeting Cards'; document.head.appendChild(titleEl);

  // Clear body if needed
  document.body.innerHTML = '';

  // ── NAV ──
  const nav = el('nav');
  const logo = el('a', 'nav-logo', { href: '#', html: 'Dola <em>AI</em> <span>Crafts</span>' });
  logo.style.fontStyle = 'normal';

  const navUl = el('ul', 'nav-links');
  ['Shop', 'Categories', 'Our Story', 'Contact'].forEach(t => {
    const li = el('li');
    const a = el('a', null, { href: '#', text: t });
    li.appendChild(a); navUl.appendChild(li);
  });
  const cartBtn = el('button', 'nav-cart', { text: '🛒 Basket (0)' });
  nav.appendChild(logo); nav.appendChild(navUl); nav.appendChild(cartBtn);
  document.body.appendChild(nav);

  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 30));

  // ── HERO ──
  const hero = el('section', 'hero');
  hero.id = 'home';

  const heroText = el('div', 'hero-text');
  heroText.appendChild(el('p', 'hero-eyebrow', { text: 'Handcrafted with heart · Made in England' }));
  const ht = el('h1', 'hero-title');
  ht.innerHTML = 'Cards that say it<br>when words <em>almost</em><br>aren\'t enough';
  heroText.appendChild(ht);
  heroText.appendChild(el('p', 'hero-sub', {
    text: 'Beautiful, thoughtfully designed greeting cards for every occasion. Each card lovingly created — from sympathy to celebration.'
  }));

  const heroCTAs = el('div', 'hero-ctas');
  heroCTAs.appendChild(el('button', 'btn-primary', { text: 'Shop All Cards' }));
  heroCTAs.appendChild(el('button', 'btn-secondary', { text: 'View Categories' }));
  heroText.appendChild(heroCTAs);

  // hero gallery
  const gallery = el('div', 'hero-gallery');
  gallery.appendChild(Object.assign(el('div'), { className: 'blob blob-1' }));
  gallery.appendChild(Object.assign(el('div'), { className: 'blob blob-2' }));

  const classes = ['ci-1', 'ci-2', 'ci-3', 'ci-4'];
  CARDS.forEach((c, i) => {
    const wrap = el('div', `card-img ${classes[i]}`);
    wrap.appendChild(img(c.img, c.title));
    gallery.appendChild(wrap);
  });

  hero.appendChild(heroText);
  hero.appendChild(gallery);
  document.body.appendChild(hero);

  // ── CATEGORIES ──
  const catSec = el('section');
  catSec.id = 'categories';

  const catHeader = el('div', 'cat-header');
  catHeader.appendChild(el('p', 'section-label', { text: 'Browse by Occasion' }));
  const catTitle = el('h2', 'section-title');
  catTitle.innerHTML = 'Find the <em>perfect</em> card';
  catHeader.appendChild(catTitle);
  catHeader.appendChild(el('p', 'section-intro', {
    text: 'Whether you need to offer comfort, celebrate a birthday, or simply say you\'re thinking of someone — we have just the card.'
  }));
  catSec.appendChild(catHeader);

  const catGrid = el('div', 'cat-grid');
  CATEGORIES.forEach(c => {
    const card = el('div', 'cat-card');
    const ci = el('img', 'cat-card-img', { src: c.img, alt: c.name });
    const ov = el('div', 'cat-card-overlay');
    ov.appendChild(el('div', 'cat-name', { text: c.name }));
    ov.appendChild(el('div', 'cat-count', { text: c.count }));
    card.appendChild(ci); card.appendChild(ov);
    catGrid.appendChild(card);
  });
  catSec.appendChild(catGrid);
  document.body.appendChild(catSec);

  // ── FEATURED ──
  const featSec = el('section');
  featSec.id = 'featured';

  const featHeader = el('div', 'feat-header');
  const featLeft = el('div');
  featLeft.appendChild(el('p', 'section-label', { text: 'Featured Cards' }));
  const featTitle = el('h2', 'section-title');
  featTitle.innerHTML = 'Our <em>latest</em> designs';
  featLeft.appendChild(featTitle);
  featHeader.appendChild(featLeft);
  const featLink = el('a', 'feat-link', { href: '#', text: 'View all cards' });
  featHeader.appendChild(featLink);
  featSec.appendChild(featHeader);

  const prodGrid = el('div', 'products-grid');
  CARDS.forEach((c, i) => {
    const card = el('div', 'product-card');
    const imgWrap = el('div', 'product-img-wrap');
    imgWrap.appendChild(img(c.img, c.title));
    if (c.badge) imgWrap.appendChild(el('span', 'product-badge', { text: c.badge }));
    const wishBtn = el('button', 'product-wish', { text: '♡' });
    imgWrap.appendChild(wishBtn);

    const info = el('div', 'product-info');
    info.appendChild(el('div', 'product-title', { text: c.title }));
    info.appendChild(el('div', 'product-sub', { text: c.sub }));
    const footer = el('div', 'product-footer');
    footer.appendChild(el('div', 'product-price', { text: c.price }));
    const addBtn = el('button', 'add-to-bag', { text: 'Add to bag' });
    addBtn.addEventListener('click', () => {
      addBtn.textContent = '✓ Added!';
      addBtn.style.background = 'var(--deep-green)';
      setTimeout(() => { addBtn.textContent = 'Add to bag'; addBtn.style.background = ''; }, 1800);
    });
    footer.appendChild(addBtn);
    info.appendChild(footer);

    card.appendChild(imgWrap); card.appendChild(info);
    prodGrid.appendChild(card);
  });
  featSec.appendChild(prodGrid);
  document.body.appendChild(featSec);

  // ── STORY BANNER ──
  const story = el('section');
  story.id = 'story';

  const storyText = el('div', 'story-text');
  storyText.appendChild(el('p', 'section-label', { text: 'Our Story' }));
  const storyTitle = el('h2', 'section-title');
  storyTitle.innerHTML = 'Made with <em>love</em>,<br>sent with meaning';
  storyText.appendChild(storyTitle);
  storyText.appendChild(el('p', 'section-intro', {
    text: 'Every card in our collection is designed by hand, inspired by English gardens, watercolour traditions, and the simple power of putting your feelings on paper. We believe a beautiful card can carry more than words ever could.'
  }));

  const stats = el('div', 'story-stats');
  [['500+', 'Unique Designs'], ['12k+', 'Happy Customers'], ['4.9★', 'Average Rating'], ['100%', 'Made in England']].forEach(([n, l]) => {
    const s = el('div', 'stat');
    s.appendChild(el('div', 'stat-num', { text: n }));
    s.appendChild(el('div', 'stat-label', { text: l }));
    stats.appendChild(s);
  });
  storyText.appendChild(stats);

  const collage = el('div', 'story-img-collage');
  [CARDS[0], CARDS[2], CARDS[1]].forEach((c, i) => {
    const ci = el('div', 'collage-img');
    ci.appendChild(img(c.img, c.title));
    collage.appendChild(ci);
  });

  story.appendChild(storyText); story.appendChild(collage);
  document.body.appendChild(story);

  // ── TESTIMONIALS ──
  const testSec = el('section');
  testSec.id = 'testimonials';

  const testHeader = el('div', 'test-header');
  testHeader.appendChild(el('p', 'section-label', { text: 'Customer Love' }));
  const testTitle = el('h2', 'section-title');
  testTitle.innerHTML = 'What our customers <em>say</em>';
  testHeader.appendChild(testTitle);
  testHeader.appendChild(el('p', 'section-intro', {
    text: 'Thousands of customers across the UK trust us to help them say the right thing.'
  }));
  testSec.appendChild(testHeader);

  const testGrid = el('div', 'test-grid');
  TESTIMONIALS.forEach(t => {
    const card = el('div', 'test-card');
    card.appendChild(el('div', 'test-quote', { html: '&ldquo;' }));
    card.appendChild(el('div', 'stars', { text: '★★★★★' }));
    card.appendChild(el('p', 'test-text', { text: t.text }));
    const auth = el('div', 'test-author');
    const av = el('div', 'test-avatar', { text: t.init });
    const nameWrap = el('div');
    nameWrap.appendChild(el('div', 'test-name', { text: t.name }));
    nameWrap.appendChild(el('div', 'test-loc', { text: t.loc }));
    auth.appendChild(av); auth.appendChild(nameWrap);
    card.appendChild(auth);
    testGrid.appendChild(card);
  });
  testSec.appendChild(testGrid);
  document.body.appendChild(testSec);

  // ── NEWSLETTER ──
  const nl = el('section');
  nl.id = 'newsletter';
  const nlWrap = el('div', 'newsletter-wrap');
  nlWrap.appendChild(el('p', 'section-label', { text: 'Stay in the loop' }));
  const nlTitle = el('h2', 'section-title');
  nlTitle.innerHTML = 'New designs, <em>first</em>';
  nlWrap.appendChild(nlTitle);
  nlWrap.appendChild(el('p', 'section-intro', {
    text: 'Join our mailing list for new arrivals, seasonal collections, and occasional crafting inspiration.'
  }));

  const form = el('div', 'email-form');
  const emailIn = el('input', 'email-input', { type: 'email', placeholder: 'your@email.com' });
  const subBtn = el('button', 'btn-primary', { text: 'Subscribe' });
  subBtn.addEventListener('click', () => {
    if (emailIn.value.includes('@')) {
      subBtn.textContent = '✓ Thank you!';
      subBtn.style.background = 'var(--deep-green)';
      emailIn.value = '';
    } else {
      emailIn.style.borderColor = 'var(--dusty-rose)';
      emailIn.placeholder = 'Please enter a valid email';
    }
  });
  form.appendChild(emailIn); form.appendChild(subBtn);
  nlWrap.appendChild(form);
  nl.appendChild(nlWrap);
  document.body.appendChild(nl);

  // ── FOOTER ──
  const footer = el('footer');
  const fGrid = el('div', 'footer-grid');

  // brand col
  const fBrand = el('div', 'footer-brand');
  const fLogo = el('a', 'nav-logo', { href: '#' });
  fLogo.innerHTML = 'Dola <em style="font-style:normal">AI</em> <span>Crafts</span>';
  fBrand.appendChild(fLogo);
  fBrand.appendChild(el('p', 'footer-desc', {
    text: 'Beautiful, handcrafted greeting cards for every moment that matters. Designed with love, delivered to your door.'
  }));
  fGrid.appendChild(fBrand);

  // link cols
  [
    { title: 'Shop', links: ['All Cards', 'Birthday', 'Sympathy', 'Thinking of You', 'Seasonal'] },
    { title: 'Info', links: ['About Us', 'Delivery', 'Returns', 'FAQ'] },
    { title: 'Contact', links: ['hello@dolaicrafts.co.uk', 'Petersfield, Hampshire', 'Instagram', 'Facebook'] },
  ].forEach(col => {
    const fc = el('div', 'footer-col');
    fc.appendChild(el('h4', null, { text: col.title }));
    const ul = el('ul');
    col.links.forEach(l => {
      const li = el('li');
      li.appendChild(el('a', null, { href: '#', text: l }));
      ul.appendChild(li);
    });
    fc.appendChild(ul);
    fGrid.appendChild(fc);
  });

  footer.appendChild(fGrid);

  const fBottom = el('div', 'footer-bottom');
  fBottom.appendChild(el('p', 'footer-copy', { text: '© 2025 Dola AI Crafts. All rights reserved.' }));
  const socials = el('div', 'social-links');
  ['ig', 'fb', 'pt', 'tw'].forEach(s => {
    socials.appendChild(el('a', 'social-btn', { href: '#', text: { ig: '◎', fb: 'f', pt: '📌', tw: '✕' }[s] }));
  });
  fBottom.appendChild(socials);
  footer.appendChild(fBottom);
  document.body.appendChild(footer);

  console.log('✅ Dola AI Crafts website built successfully.');
})();
