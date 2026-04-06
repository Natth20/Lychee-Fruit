# 🍈 Lychee Fruit BV — Website Setup Guide

## 📁 File Structure

```
lycheefruit/
├── index.html          ← Main landing page (homepage)
├── product.html        ← Product detail page (works for all 3 fruits)
├── cart.html           ← Cart + Order form
├── about.html          ← About Us page
├── shipping.html       ← Shipping & Returns policy
├── style.css           ← Shared styles
├── shared.js           ← Shared logic (cart, lang, cursor, etc.)
└── images/             ← 📸 PUT YOUR PHOTOS HERE
    ├── lychee-product.jpg      ← Main lychee photo
    ├── lychee-1.jpg            ← Gallery photo 1
    ├── lychee-2.jpg            ← Gallery photo 2
    ├── lychee-3.jpg            ← Gallery photo 3
    ├── lychee-origin.jpg       ← Orchard/farm photo
    ├── mango-product.jpg
    ├── mango-1.jpg
    ├── mango-2.jpg
    ├── mango-3.jpg
    ├── mango-origin.jpg
    ├── strawberry-product.jpg
    ├── strawberry-1.jpg
    ├── strawberry-2.jpg
    ├── strawberry-3.jpg
    └── strawberry-origin.jpg
```

---

## 🖼️ Adding Your Product Photos

1. Name your photos **exactly** as shown above
2. Place them inside the `images/` folder
3. Recommended sizes:
   - Product main: **800×800px** (square)
   - Gallery:       **800×800px** (square)
   - Origin/farm:   **1200×800px** (landscape)
4. Format: JPG or WebP (WebP is faster)
5. If a photo is missing → the site automatically shows the fruit emoji instead ✅

---

## ⚡ EmailJS Setup (Free — No Backend Needed)

### Step 1 — Create Account
Go to **https://www.emailjs.com** → Sign Up (free plan: 200 emails/month)

### Step 2 — Add Email Service
- Dashboard → **Email Services** → Add New Service
- Connect your `info@lycheefruit.nl` Gmail or SMTP
- Note the **Service ID** (e.g., `service_abc123`)

### Step 3 — Create Contact Template
- Dashboard → **Email Templates** → Create New Template
- Template name: `contact_template`
- Use these variables in your template body:

```
From: {{from_name}} <{{from_email}}>
Company: {{company}}
Inquiry Type: {{inquiry_type}}

Message:
{{message}}
```

- Set **To Email** to: `info@lycheefruit.nl`
- Note the **Template ID** (e.g., `template_xyz789`)

### Step 4 — Create Order Template
- Create another template named `order_template`
- Template body:

```
NEW ORDER from {{customer_name}}
Email: {{customer_email}} | Phone: {{phone}}
Company: {{company}}

Delivery Address:
{{address}}, {{postal}} {{city}}, {{country}}

ORDER ITEMS:
{{order_items}}

Total: {{order_total}}

Notes: {{notes}}
```

- Set **To Email** to: `order@lycheefruit.nl`

### Step 5 — Get Your Public Key
- Dashboard → **Account** → **API Keys**
- Copy your **Public Key**

### Step 6 — Insert Keys into the Website

Open `index.html` and find these 3 lines (~line 450):
```javascript
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // ← replace
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // ← replace
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // ← replace (contact template)
```

Open `cart.html` and find these 3 lines (~line 200):
```javascript
const EMAILJS_PUBLIC_KEY     = 'YOUR_PUBLIC_KEY';         // ← same key
const EMAILJS_SERVICE_ID     = 'YOUR_SERVICE_ID';         // ← same service
const EMAILJS_TEMPLATE_ORDER = 'YOUR_ORDER_TEMPLATE_ID';  // ← order template
```

---

## 🌍 Language Switching

The site supports **English (EN)** and **Dutch (NL)** out of the box.
- Language choice is saved in browser (localStorage)
- All text translates automatically when user clicks EN/NL

---

## 🛒 Cart System

- Cart is saved in browser localStorage
- Works across all pages (badge updates automatically)
- Order form in cart.html sends full order details to `order@lycheefruit.nl` via EmailJS

---

## 🚀 Deploying the Website

### Option A — Upload to your hosting (simplest)
1. Upload the entire `lycheefruit/` folder to your web host via FTP
2. Point your domain `lycheefruit.nl` to the folder

### Option B — Netlify (free, fast)
1. Go to **https://netlify.com** → Login
2. Drag & drop the `lycheefruit/` folder
3. Get a free URL instantly (e.g., `lycheefruit.netlify.app`)
4. Add your custom domain in Settings

### Option C — GitHub Pages (free)
1. Create a GitHub repository
2. Upload files
3. Settings → Pages → Deploy from main branch

---

## 📞 Company Details (already in the site)

| Field | Value |
|-------|-------|
| Company | Lychee Fruit BV |
| Address | George Gershwinlaan 241, 1082 MT Amsterdam |
| Email | info@lycheefruit.nl |
| Order | order@lycheefruit.nl |
| Pricelist | pricelist@lycheefruit.nl |
| Finance | finance@lycheefruit.nl |
| Phone | +31 6 200 81 982 |
| Website | www.lycheefruit.nl |
| KVK | 96505664 |
| VAT | NL867640558B01 |
| IBAN | NL12 REVO 2775 0284 62 |
| BIC | REVONL22 |

---

## ❓ Questions?

Contact the developer or email info@lycheefruit.nl
