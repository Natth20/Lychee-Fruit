const fs = require('fs');

const files = ['index.html', 'about.html', 'products.html', 'product.html', 'cart.html', 'shipping.html', 'privacy.html', 'contact.html'];

const navTemplate = (active) => `<!-- Navbar -->
<nav id="nav">
  <a class="nav-brand" href="index.html">
    <span class="nav-brand-main">Lychee <em>Fruit</em> BV</span>
    <span class="nav-brand-sub">Hoofddorp · Netherlands</span>
  </a>
  
  <ul class="nav-links">
    <li><a href="index.html" ${active === 'index' ? 'class="active"' : ''} data-t="f_home">Home</a></li>
    <li><a href="products.html" ${active === 'products' ? 'class="active"' : ''} data-t="nav_products">Collection</a></li>
    <li><a href="about.html" ${active === 'about' ? 'class="active"' : ''} data-t="nav_about">Atelier</a></li>
    <li><a href="shipping.html" ${active === 'shipping' ? 'class="active"' : ''} data-t="f_shipping">Logistics</a></li>
    <li><a href="contact.html" ${active === 'contact' ? 'class="active"' : ''} data-t="nav_contact">Contact</a></li>
  </ul>
  
  <div class="nav-actions" style="display:flex; align-items:center; gap:16px;">
    <div id="lang-sw" class="dock-lang" style="position:static; background:transparent; border:none; padding:0;">
      <button class="lbtn on" data-l="en">EN</button>
      <button class="lbtn" data-l="nl">NL</button>
    </div>
    <a class="nav-cart-btn ${active === 'cart' ? 'active' : ''}" href="cart.html" title="Cart">
      <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 01-8 0"></path></svg>
      <span class="cart-count"></span>
    </a>
    <div class="nav-toggle"><span></span><span></span><span></span></div>
  </div>
</nav>`;

const footerTemplate = `<!-- Footer -->
<footer>
  <div class="footer-top">
    <div class="f-info">
      <h3 class="sec-label" style="justify-content: flex-start; margin-bottom: 24px; color: var(--gold);">Pearl Atelier</h3>
      <p class="f-info-sub" data-t="f_vision">
        We source the world’s most exclusive Lychee fruit from elite orchards, 
        bringing a taste of untamed luxury and refined sweetness to Hoofddorp and beyond.
      </p>
      <form class="f-news-form" onsubmit="handleNewsletterSubmit(event)">
        <input type="email" id="nl-email" placeholder="Join our private circle" data-t="f_newsletter_ph" required>
        <button class="btn-fill rose">Join</button>
      </form>
    </div>
    <div class="f-actions-col">
      <div class="f-links-row">
        <a href="index.html" data-t="f_home">Home</a>
        <a href="products.html" data-t="nav_products">Collection</a>
        <a href="about.html" data-t="nav_about">Atelier</a>
        <a href="shipping.html" data-t="f_shipping">Logistics</a>
        <a href="privacy.html" data-t="f_privacy">Privacy</a>
        <a href="contact.html" data-t="nav_contact">Contact</a>
      </div>
      <div class="f-socials">
        <a class="f-soc" href="https://wa.me/31620081982" title="WhatsApp"><svg viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg></a>
        <a class="f-soc" href="mailto:info@lycheefruit.nl" title="Email"><svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg></a>
      </div>
      <div class="f-copy-wrap">
        Leeghwaterstraat 87, 2132SR Hoofddorp<br>
        © 2025 Lychee Fruit BV · KVK: 96505664
      </div>
    </div>
  </div>
  <div class="monumental-text">Lychee <em>Fruit</em> BV</div>
</footer>`;

files.forEach(f => {
  if (!fs.existsSync(f)) return;
  console.log('Processing', f);
  let html = fs.readFileSync(f, 'utf8');

  // Remove standalone Lang Switcher
  html = html.replace(/<!-- Lang Switcher -->\s*<div id="lang-sw">[\s\S]*?<\/div>/, '');

  // Replace Nav
  const activeLink = f.replace('.html', '');
  html = html.replace(/<!-- Navbar -->[\s\S]*?<\/nav>/, navTemplate(activeLink));

  // Replace Footer
  if (f !== 'product.html') { // product.html has unique specific footer logic sometimes? Actually we can rewrite it too.
    html = html.replace(/<!-- Footer -->[\s\S]*?<\/footer>/, footerTemplate);
  } else {
    // just replacing it anyway for consistency
    html = html.replace(/<!-- Footer -->[\s\S]*?<\/footer>/, footerTemplate);
  }

  fs.writeFileSync(f, html);
});
console.log('Done!');
