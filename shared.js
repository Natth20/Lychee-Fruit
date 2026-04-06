/* ════════════════════════════════════════
   LYCHEE FRUIT BV — Shared Components JS
════════════════════════════════════════ */

// ── TRANSLATIONS ──────────────────────────
const LANG = {
  en: {
    nav_products: "Products", nav_origins: "Origins", nav_about: "About Us",
    nav_contact: "Contact", nav_cart: "Cart", nav_order: "Order Now",
    footer_desc: "Premium exotic fruit importer based in Hoofddorp. Bringing the world's finest fruits directly from farm to your table.",
    f_nav: "Navigation", f_products: "Products", f_company: "Company", f_contact: "Contact",
    f_home: "Home", f_about: "About Us", f_shipping: "Shipping & Returns", f_privacy: "Privacy",
    f_vision: "We source the world’s most exclusive Lychee fruit from elite orchards, bringing a taste of untamed luxury and refined sweetness to Hoofddorp and beyond.",
    f_newsletter_ph: "Join our private circle",
    copy: "© 2025 Lychee Fruit BV · All rights reserved",
    kvk: "KVK 96505664 · VAT NL867640558B01",
    cart_empty: "Your cart is empty",
    added_cart: "added to cart!",
    removed_cart: "removed from cart",
    scroll: "Scroll to explore"
  },
  nl: {
    nav_products: "Producten", nav_origins: "Herkomst", nav_about: "Over Ons",
    nav_contact: "Contact", nav_cart: "Winkelwagen", nav_order: "Bestellen",
    footer_desc: "Premium importeur van exotisch fruit, gevestigd in Hoofddorp. Wij brengen 's werelds beste fruit rechtstreeks van de boerderij naar uw tafel.",
    f_nav: "Navigatie", f_products: "Producten", f_company: "Bedrijf", f_contact: "Contact",
    f_home: "Home", f_about: "Over Ons", f_shipping: "Verzending & Retour", f_privacy: "Privacy",
    f_vision: "Wij betrekken de meest exclusieve Lychee fruit uit elite boomgaarden, en brengen een smaak van ongetemde luxe en verfijnde zoetheid naar Hoofddorp en ver daarbuiten.",
    f_newsletter_ph: "Meld u aan voor onze privékring",
    copy: "© 2025 Lychee Fruit BV · Alle rechten voorbehouden",
    kvk: "KVK 96505664 · BTW NL867640558B01",
    cart_empty: "Uw winkelwagen is leeg",
    added_cart: "toegevoegd aan winkelwagen!",
    removed_cart: "verwijderd uit winkelwagen",
    scroll: "Scroll om te verkennen"
  }
};

let currentLang = localStorage.getItem('lf_lang') || 'en';

function setLang(l) {
  currentLang = l;
  localStorage.setItem('lf_lang', l);
  document.documentElement.lang = l;
  document.querySelectorAll('.lbtn').forEach(b => b.classList.toggle('on', b.dataset.l === l));
  applyTranslations();
}

// Global Lang Update
function updateLangHTML() {
  document.querySelectorAll('[data-t]').forEach(el => {
    const key = el.dataset.t;
    if (LANG[currentLang][key]) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = LANG[currentLang][key];
      } else {
        el.innerHTML = LANG[currentLang][key];
      }
    }
  });
  if (typeof PAGE_TRANSLATIONS !== 'undefined' && PAGE_TRANSLATIONS[currentLang]) {
    const t = PAGE_TRANSLATIONS[currentLang];
    document.querySelectorAll('[data-pt]').forEach(el => {
      const key = el.dataset.pt;
      if (t[key]) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = t[key];
        } else {
          el.innerHTML = t[key];
        }
      }
    });
  }
}

function applyTranslations() {
  updateLangHTML();
}

// ── CART ──────────────────────────────────
function getCart() {
  try { return JSON.parse(localStorage.getItem('lf_cart') || '[]'); }
  catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem('lf_cart', JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(i => i.id === product.id);
  if (existing) {
    existing.qty += product.qty || 1;
  } else {
    cart.push({ ...product, qty: product.qty || 1 });
  }
  saveCart(cart);
  showToast('🛒 ' + product.name[currentLang] + ' ' + LANG[currentLang].added_cart);
}

function removeFromCart(id) {
  const cart = getCart().filter(i => i.id !== id);
  saveCart(cart);
}

function updateCartQty(id, qty) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty = Math.max(1, qty);
    saveCart(cart);
  }
}

function getCartCount() {
  return getCart().reduce((s, i) => s + i.qty, 0);
}

function getCartTotal() {
  return 0; // Prices removed as per user request
}

function updateCartBadge() {
  const count = getCartCount();
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.classList.toggle('show', count > 0);
  });
}

// ── PRODUCTS DATA ─────────────────────────
const PRODUCTS = {
  lychee: {
    id: 'lychee',
    category: 'Tropical',
    region: 'Asia',
    name: { en: 'Lychee', nl: 'Lychee' },
    subtitle: { en: 'From the Orchards of China', nl: 'Uit de Boomgaarden van China' },
    flag: '🇨🇳',
    origin: { en: 'Guangdong Province, China', nl: 'Provincie Guangdong, China' },
    emoji: '',
    img: 'images/1.webp',
    imgs: ['images/imgpro.jpg', 'images/imgpro2.png', 'images/imgpro3.png'],
    color: '#E8325A',
    sizes: [
      { label: '500g' },
      { label: '1 kg' },
      { label: '2 kg' },
    ],
    desc: {
      en: "Juicy, fragrant, jewel-like lychees straight from the sun-drenched orchards of southern China's Guangdong Province. Harvested by hand at the peak of ripeness and cold-preserved within hours.",
      nl: "Sappige, geurende, juweelachtige lychees rechtstreeks uit de zonnige boomgaarden van Guangdong in Zuid-China. Met de hand geplukt op het hoogtepunt van rijpheid."
    },
    details: {
      en: ["Naturally ripened on tree", "Direct air freight from China", " Unbroken cold chain", " Lab certified, pesticide-free"],
      nl: ["Natuurlijk gerijpt aan de boom", "Directe luchtvracht uit China", " Ononderbroken koelketen", " Laboratorium gecertificeerd"]
    },
    nutr: { kcal: 66, carb: "16.5g", sug: "15g", fat: "0.4g", pro: "0.8g", fib: "1.3g" }
  },
  mango: {
    id: 'mango',
    category: 'Tropical',
    region: 'South America',
    name: { en: 'Mango', nl: 'Mango' },
    subtitle: { en: "Brazil's Golden Treasure", nl: "Brazilië's Gouden Schat" },
    flag: '🇧🇷',
    origin: { en: 'São Francisco Valley, Brazil', nl: 'São Francisco Vallei, Brazilië' },
    emoji: '',
    img: 'images/2.png',
    imgs: ['images/mango.jpg', 'images/mango2.jpg', 'images/mango3.jpg'],
    color: '#F0883C',
    sizes: [
      { label: '1 kg' },
      { label: '2 kg' },
      { label: '5 kg' },
    ],
    desc: {
      en: "Sun-kissed, buttery Brazilian mangoes bursting with tropical sweetness unlike anything you've tasted. Grown in the unique microclimate of the São Francisco Valley — intense sun, warm nights, mineral-rich soil.",
      nl: "Zonnige, boterachtige Braziliaanse mango's vol tropische zoetheid. Geteeld in het unieke microklimaat van de São Francisco Vallei."
    },
    details: {
      en: [" 320+ sunny days per year", " Direct air freight from Brazil", " Unbroken cold chain", " Zero artificial ripening agents"],
      nl: [" 320+ zonnige dagen per jaar", " Directe luchtvracht uit Brazilië", " Ononderbroken koelketen", " Geen kunstmatige rijpmiddelen"]
    },
    nutr: { kcal: 60, carb: "15g", sug: "14g", fat: "0.3g", pro: "0.8g", fib: "1.6g" }
  },
  strawberry: {
    id: 'strawberry',
    category: 'Berries',
    region: 'Europe',
    name: { en: 'Strawberry', nl: 'Aardbei' },
    subtitle: { en: "The World's Finest Berry", nl: "De Beste Aardbei ter Wereld" },
    flag: '🇧🇪',
    origin: { en: 'Wépion, Belgium', nl: 'Wépion, België' },
    emoji: '',
    img: 'images/3.webp',
    imgs: ['images/strawberry-1.jpg', 'images/strawberry-2.jpg', 'images/strawberry-3.jpg'],
    color: '#C1121F',
    sizes: [
      { label: '400g' },
      { label: '800g' },
      { label: '2 kg' },
    ],
    desc: {
      en: "World-renowned Belgian strawberries from the Wépion region on the Meuse river — the certified strawberry capital of the world for over 150 years. Explosive flavor, unmatched aroma, EU Protected Origin certified.",
      nl: "Wereldberoemde Belgische aardbeien uit de Wépion-regio aan de Maas. Explosieve smaak, EU Beschermde Oorsprong."
    },
    details: {
      en: [" EU Protected Origin certified", " Direct from Wépion, Belgium", " Unbroken cold chain", " Lab certified, pesticide-free"],
      nl: [" EU Beschermde Oorsprong gecertificeerd", " Rechtstreeks uit Wépion", " Ononderbroken koelketen", " Laboratorium gecertificeerd"]
    },
    nutr: { kcal: 32, carb: "7.7g", sug: "4.9g", fat: "0.3g", pro: "0.7g", fib: "2.0g" }
  },
  mangosteen: {
    id: 'mangosteen',
    category: 'Tropical',
    region: 'Asia',
    name: { en: 'Mangosteen', nl: 'Mangosteen' },
    subtitle: { en: 'The Queen of Fruits', nl: 'De Koningin der Vruchten' },
    flag: '🇹🇭',
    origin: { en: 'Chanthaburi, Thailand', nl: 'Chanthaburi, Thailand' },
    emoji: '',
    img: 'images/4.webp',
    imgs: [],
    color: '#4B2E58',
    sizes: [{ label: '1 kg' }, { label: '2 kg' }],
    desc: {
      en: "Beneath a thick royal purple rind lies snow-white, melt-in-your-mouth flesh that balances perfect floral sweetness with a hint of citrus tartness. Extremely rare in Europe in this pristine state.",
      nl: "Achter de paarse schil schuilt hagelwit vruchtvlees dat smelt op de tong met een perfecte bloemige zoetheid. Zeldzaam in Europa."
    },
    details: { en: [" Known as the Queen of Fruits", " 24hr harvest-to-flight", " Temperature controlled"], nl: [" De Koningin der Vruchten", " 24u oogst-tot-vlucht", " Gecontroleerde temperatuur"] },
    nutr: { kcal: 73, carb: "18g", sug: "16g", fat: "0.6g", pro: "0.4g", fib: "1.8g" }
  },
  pitaya: {
    id: 'pitaya',
    category: 'Tropical',
    region: 'South America',
    name: { en: 'Yellow Pitaya', nl: 'Gele Pitaya' },
    subtitle: { en: 'The Honey Dragon', nl: 'De Honingdraak' },
    flag: '🇪🇨',
    origin: { en: 'Palora, Ecuador', nl: 'Palora, Ecuador' },
    emoji: '',
    img: 'images/5.jpg',
    imgs: [],
    color: '#ECB53A',
    sizes: [{ label: '2 pcs' }, { label: '4 pcs' }],
    desc: {
      en: "Unlike red dragon fruits, the Ecuadorian Yellow Pitaya is renowned for its intense, honey-like sweetness and refreshing crunch. Grown exclusively in the Amazonian foothills of Palora.",
      nl: "In tegenstelling tot rode drakenvruchten, is de Ecuadoraanse Gele Pitaya beroemd om zijn intense, honingachtige zoetheid."
    },
    details: { en: [" Brix level 22+ (Honey sweet)", " Volcanic soil grown", " Hand-wrapped & flown direct"], nl: [" Brix niveau 22+ (Honingzoet)", " Gegroeid op vulkanische grond", " Handverpakt & direct gevlogen"] },
    nutr: { kcal: 60, carb: "13g", sug: "9g", fat: "1.5g", pro: "2.0g", fib: "3.0g" }
  },
  passion: {
    id: 'passion',
    category: 'Tropical',
    region: 'South America',
    name: { en: 'Granadilla', nl: 'Granadilla' },
    subtitle: { en: 'Sweet Passion', nl: 'Zoete Passie' },
    flag: '🇨🇴',
    origin: { en: 'Andes Mountains, Colombia', nl: 'Andesgebergte, Colombia' },
    emoji: '',
    img: 'images/6.png',
    imgs: [],
    color: '#D27D2D',
    sizes: [{ label: '500g' }, { label: '1 kg' }],
    desc: {
      en: "The Granadilla is the sweet, aromatic cousin of the tart passion fruit. Crack open the brittle orange shell to reveal a jelly-like pulp that is intensely fragrant, honey-sweet, and delightfully crunchy.",
      nl: "De Granadilla is het zoete, aromatische neefje van de passievrucht. Intens geurig, honingzoet en heerlijk knapperig."
    },
    details: { en: [" High altitude cultivation", " Next-day air transit", " Ambient cold chain"], nl: [" Teelt op grote hoogte", " Volgende dag luchttransport", " Omgevingskoude keten"] },
    nutr: { kcal: 97, carb: "23g", sug: "11g", fat: "0.7g", pro: "2.2g", fib: "10.4g" }
  },
  rambutan: {
    id: 'rambutan',
    category: 'Tropical',
    region: 'Asia',
    name: { en: 'Rambutan', nl: 'Ramboetan' },
    subtitle: { en: 'The Crimson Pearl', nl: 'De Karmozijnen Parel' },
    flag: '🇻🇳',
    origin: { en: 'Mekong Delta, Vietnam', nl: 'Mekong Delta, Vietnam' },
    emoji: '',
    img: 'images/8.webp',
    imgs: ['images/g2.jpg', 'images/g3.jpg', 'images/g4.jpg',],
    color: '#B23A48',
    sizes: [{ label: '1 kg' }, { label: '2 kg' }],
    desc: {
      en: "A striking, hairy exterior hides a translucent, grape-like orb of pure exotic refreshment. Brighter and slightly more acidic than a lychee, these are picked just hours before their flight to Europe.",
      nl: "Een opvallende harige buitenkant verbergt een doorschijnende, druifachtige bol van pure exotische verfrissing."
    },
    details: { en: [" Picked with branch attached", " Direct from Mekong Delta", " Ultra-fast cold transit"], nl: [" Geplukt met tak nog vast", " Direct vanuit de Mekong Delta", " Ultrasnel koud transport"] },
    nutr: { kcal: 82, carb: "21g", sug: "19g", fat: "0.2g", pro: "0.9g", fib: "0.9g" }
  },
  // white_strawberry: {
  //   id: 'white_strawberry',
  //   category: 'Berries',
  //   region: 'Asia',
  //   name: { en: 'White Jewel', nl: 'Witte Juweel' },
  //   subtitle: { en: 'The Phantom Berry', nl: 'De Spookbes' },
  //   flag: '🇯🇵',
  //   origin: { en: 'Saga Prefecture, Japan', nl: 'Saga Prefectuur, Japan' },
  //   emoji: '',
  //   img: 'images/9.webp',
  //   imgs: [],
  //   color: '#E5DED8',
  //   sizes: [{ label: 'Gift Box (12 pcs)' }],
  //   desc: {
  //     en: "The Shiroi Houseki (White Jewel) is cultivated in extreme darkness and carefully exposed to just enough light to develop sweetness while remaining completely white. Notes of pineapple and candy.",
  //     nl: "Gekweekt in duisternis en zorgvuldig blootgesteld aan net genoeg licht om zoetheid te ontwikkelen terwijl het volledig wit blijft."
  //   },
  //   details: { en: [" Grown by a single Japanese master", " Perfect luxury gift", " First Class Air Freight"], nl: [" Gekweekt door één Japanse meester", " Perfect luxe cadeau", " First Class Luchtvracht"] },
  //   nutr: { kcal: 32, carb: "8g", sug: "5g", fat: "0.3g", pro: "0.7g", fib: "2.0g" }
  // },
  finger_lime: {
    id: 'finger_lime',
    category: 'Citrus',
    region: 'Oceania',
    name: { en: 'Caviar Lime', nl: 'Kaviaarlimoen' },
    subtitle: { en: 'Citrus Caviar', nl: 'Citrus Kaviaar' },
    flag: '🇦🇺',
    origin: { en: 'Byron Bay, Australia', nl: 'Byron Bay, Australië' },
    emoji: '',
    img: 'images/9.webp',
    imgs: [],
    color: '#8A9A5B',
    sizes: [{ label: '100g (~8 pcs)' }, { label: '250g' }],
    desc: {
      en: "A rare Australian native. Slit open the dark skin to release hundreds of tiny, perfect pearls that burst on the palate with a sophisticated, tart lime flavor. Essential for fine dining.",
      nl: "Een zeldzame Australische inheemse soort. De perfecte parels barsten op de tong met een verfijnde, pittige limoensmaak."
    },
    details: { en: [" Michelin-starred chef staple", " Wild-harvested", " Kept at exact 4°C in transit"], nl: [" Favoriet van Michelin-koks", " In het wild geoogst", " Transport op exact 4°C"] },
    nutr: { kcal: 30, carb: "10g", sug: "2g", fat: "0.2g", pro: "0.5g", fib: "3.5g" }
  },
  crown_melon: {
    id: 'crown_melon',
    category: 'Melons',
    region: 'Asia',
    name: { en: 'Crown Melon', nl: 'Kroonmeloen' },
    subtitle: { en: 'The Emperor of Fruit', nl: 'De Keizer der Vruchten' },
    flag: '🇯🇵',
    origin: { en: 'Shizuoka, Japan', nl: 'Shizuoka, Japan' },
    emoji: '',
    img: 'images/10.webp',
    imgs: ['images/crown_melon1.jpg', 'images/crown_melon2.jpg', 'images/crown_melon3.jpg'],
    color: '#A9CFA5',
    sizes: [{ label: '1 Melon (Premium Box)' }],
    desc: {
      en: "The Shizuoka Crown Melon represents the pinnacle of Japanese agricultural artisanship. Only one melon is allowed to grow per vine, absorbing all nutrients for a mesmerizing musk flavor and melt-away texture.",
      nl: "Slechts één meloen mag per wijnstok groeien, wat zorgt voor een betoverende muskusachtige smaak en een textuur die smelt in de mond."
    },
    details: { en: [" Each melon receives a numbered ID", " 1 Melon per vine rule", " Presented in a wooden kiri box"], nl: [" Elke meloen krijgt een genummerd ID", " 1 Meloen per wijnstok regel", " Gepresenteerd in een houten kiri doos"] },
    nutr: { kcal: 34, carb: "8g", sug: "7g", fat: "0.1g", pro: "0.8g", fib: "0.9g" }
  }
};


// ── CURSOR ────────────────────────────────
// Removed custom cursor for a cleaner native experience in the new design.
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('on'), 2800);
}

// ── NAVBAR SCROLL ─────────────────────────
function initNavScroll() {
  const nav = document.getElementById('nav');
  if (!nav) return;
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 60));
  // mark active link
  const path = location.pathname.split('/').pop() || 'index.html';
  nav.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href').split('/').pop();
    if (href === path) a.classList.add('active');
  });
}

// ── MOBILE NAV ────────────────────────────
function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    links.classList.toggle('active');
    toggle.classList.toggle('active');
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('active');
    toggle.classList.remove('active');
  }));
}

// ── SCROLL REVEAL ─────────────────────────
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('on'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.rv').forEach(el => obs.observe(el));
}

// ── COUNTER ANIMATION ─────────────────────
function initCounters() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.n;
      const suf = el.dataset.s || '';
      const disp = target >= 1000 ? Math.round(target / 1000) : target;
      let start = null;
      (function step(ts) {
        if (!start) start = ts;
        const p = Math.min((ts - start) / 1800, 1);
        const ease = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(ease * disp) + suf;
        if (p < 1) requestAnimationFrame(step);
      })(performance.now());
      obs.unobserve(el);
    });
  }, { threshold: .5 });
  document.querySelectorAll('.count').forEach(el => obs.observe(el));
}

// ── LOADER ────────────────────────────────
function initLoader() {
  const hide = () => {
    setTimeout(() => {
      const l = document.getElementById('loader');
      if (l) l.classList.add('gone');
    }, 800); // reduced delay slightly for better UX
  };

  if (document.readyState === 'complete') {
    hide();
  } else {
    window.addEventListener('load', hide);
    // Fallback just in case load is blocked by missing images
    setTimeout(hide, 3000);
  }
}

// ── INIT ALL ──────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();
  initMobileNav();
  initReveal();
  initCounters();
  initLoader();
  updateCartBadge();
  // apply saved language
  setLang(currentLang);
  document.querySelectorAll('.lbtn').forEach(b => {
    b.addEventListener('click', () => setLang(b.dataset.l));
  });

  // ── EFFECT 2: MAGNETIC SPOTLIGHT GLOBAL ACTIVATION ── 
  const applyMagSpot = () => {
    const cards = document.querySelectorAll('.cat-item, .company-card, .info-card, .p-card');
    cards.forEach(card => {
      if (!card.classList.contains('mag-spot')) {
        card.classList.add('mag-spot');
      }
      if (!card.dataset.magBound) {
        card.addEventListener('mousemove', function (e) {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          card.style.setProperty('--mouse-x', `${x}px`);
          card.style.setProperty('--mouse-y', `${y}px`);
        });
        card.dataset.magBound = 'true';
      }
    });
  };

  applyMagSpot();
  const observer = new MutationObserver(applyMagSpot);
  observer.observe(document.body, { childList: true, subtree: true });
});

// ── WHATSAPP FORM SUBMISSIONS ──
function handleNewsletterSubmit(e) {
  e.preventDefault();
  const inputEl = e.target.querySelector('input[type="email"]') || e.target.querySelector('#nl-email');
  const email = inputEl ? inputEl.value : '';
  if (!email) return;

  const msg = `*Newsletter Subscription Request* 📩\n\n*Email Address:*\n${email}\n\nPlease add me to the private circle!`;
  window.open("https://wa.me/31620081982?text=" + encodeURIComponent(msg), '_blank');

  showToast('Subscription request routed to our team!');
  e.target.reset();
}

function handleVipSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const name = form.querySelector('#v_name')?.value || '';
  const email = form.querySelector('#v_email')?.value || '';
  const type = form.querySelector('#v_type')?.value || '';
  const message = form.querySelector('#v_msg')?.value || '';

  const typeDesc = {
    'private': 'Private VIP Order',
    'wholesale': 'Wholesale / B2B',
    'events': 'Event Catering',
    'other': 'Other Inquiry'
  }[type] || type;

  const msg = `*New ${typeDesc} Request* 💎\n\n*Contact Details:*\nName: ${name}\nEmail: ${email}\n\n*Message:*\n${message}`;
  window.open("https://wa.me/31620081982?text=" + encodeURIComponent(msg), '_blank');

  showToast('Inquiry securely transmitted via WhatsApp.');
  form.reset();
}
