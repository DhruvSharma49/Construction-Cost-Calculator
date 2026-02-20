# 🏗 Construction Cost Calculator — India 2024

> Real-time construction cost estimator for India built with **React + Tailwind CSS**.
> Based on **CPWD Schedule of Rates 2024**. Auto city detection via [ipapi.co](https://ipapi.co) (free, no API key needed).

---

## 📸 Features

- ✅ **Auto city detection** via IP geolocation (ipapi.co — free, no key)
- ✅ **11 construction types** with real CPWD 2024 base rates
- ✅ **4 finish levels** — Economy → Luxury with multipliers
- ✅ **6 floor options** with structural surcharges
- ✅ **23 Indian cities** with individual cost index
- ✅ **State-level fallbacks** if exact city not found
- ✅ **6 optional add-ons** — lift, solar, parking, CCTV, etc.
- ✅ **GST (5%)** and **Architect fees (6%)** toggleable
- ✅ **Contingency reserve (8%)** auto-included
- ✅ **Realistic ±18% cost range** shown
- ✅ **Visual bar chart** cost breakdown
- ✅ **Unit converter** — sqft ↔ sq.m ↔ Gaj (live)
- ✅ **Print / Save as PDF** button
- ✅ **Fully responsive** — mobile + desktop
- ✅ **No backend needed** — 100% client-side

---

## 📁 Project Structure

```
construction-calculator/
│
├── public/
│   └── index.html                   # HTML entry point + Google Fonts
│
├── src/
│   │
│   ├── data/                        # 📦 Pure data — no React
│   │   ├── buildTypes.js            # BUILD_TYPES, FINISH_LEVELS, FLOOR_OPTS, ADD_ONS, constants
│   │   └── cities.js                # CITY_INDEX, STATE_FALLBACKS, CITIES_LIST
│   │
│   ├── utils/                       # 🔧 Pure utility functions — no React
│   │   ├── formatters.js            # fmtINR(), fmtLakh()
│   │   ├── areaConverter.js         # toSqft(), allUnits()
│   │   └── calculator.js            # runCalculation() — full cost engine
│   │
│   ├── hooks/
│   │   └── useLocationDetect.js     # 📍 IP geolocation custom hook
│   │
│   ├── components/
│   │   ├── InfoTip.jsx              # ℹ️  Hover tooltip
│   │   ├── BarRow.jsx               # 📊 Cost distribution bar
│   │   ├── LocationBadge.jsx        # 🟢 detecting / found / manual / failed badge
│   │   ├── RateReferenceCard.jsx    # 📋 2024 rates table
│   │   ├── InputPanel.jsx           # ⬅️  Left panel — full input form
│   │   ├── ResultPanel.jsx          # ➡️  Right panel — results + empty state
│   │   └── Calculator.jsx           # 🧠 Main page — connects everything
│   │
│   ├── App.jsx                      # Header + Footer wrapper
│   ├── index.js                     # React DOM entry point
│   └── index.css                    # Tailwind directives + base resets
│
├── package.json
├── tailwind.config.js               # Bebas Neue font + fadeUp animation
├── postcss.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js **v16+**
- npm **v8+**

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start
```

Opens at **http://localhost:3000**

### Production Build

```bash
npm run build
```

Output goes to `/build` folder — ready to deploy anywhere.

---

## 🌐 Deployment Options

### Option A — Vercel *(Recommended — Free)*
```bash
npm install -g vercel
npm run build
vercel --prod
```
Or drag the `/build` folder to [vercel.com/new](https://vercel.com/new)

---

### Option B — Netlify *(Free)*
```bash
npm run build
```
Drag the `/build` folder to [app.netlify.com/drop](https://app.netlify.com/drop)

---

### Option C — GitHub Pages *(Free)*

1. Add to `package.json`:
```json
"homepage": "https://yourusername.github.io/construction-calculator"
```

2. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

3. Add scripts to `package.json`:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d build"
```

4. Deploy:
```bash
npm run deploy
```

---

### Option D — VPS / Custom Server *(nginx)*

```bash
npm run build
# Upload /build folder to your server
```

**nginx config:**
```nginx
server {
    listen 80;
    server_name yourcalculator.com;
    root /var/www/construction-calculator/build;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    gzip on;
    gzip_types text/css application/javascript application/json;
}
```

---

## 🧮 Calculation Logic

```
Base Cost     = Area (sqft) × Base Rate × Finish Multiplier × (1 + Floor Surcharge) × City Index
Architect Fee = Base Cost × 6%                          (if enabled)
Add-on Total  = Sum of selected add-ons × City Index
─────────────────────────────────────────────────────
Subtotal      = Base Cost + Architect Fee + Add-on Total
Contingency   = Subtotal × 8%
Pre-tax       = Subtotal + Contingency
GST           = Pre-tax × 5%                           (if enabled)
─────────────────────────────────────────────────────
Grand Total   = Pre-tax + GST
Range         = Grand Total × 0.88  →  Grand Total × 1.18
```

---

## 🏙 City Cost Index

| City | Index | vs National Avg |
|------|-------|-----------------|
| Mumbai | ×1.55 | +55% |
| Delhi / NCR | ×1.45 | +45% |
| Gurgaon / NCR | ×1.45 | +45% |
| Noida / NCR | ×1.42 | +42% |
| Faridabad / NCR | ×1.40 | +40% |
| Bangalore | ×1.35 | +35% |
| Pune | ×1.25 | +25% |
| Hyderabad | ×1.20 | +20% |
| Chennai | ×1.18 | +18% |
| Chandigarh | ×1.12 | +12% |
| Ahmedabad / Kochi | ×1.10 | +10% |
| Kolkata | ×1.08 | +8% |
| Surat / Coimbatore | ×1.05 | +5% |
| Jaipur / Nagpur | ×1.00 | National avg |
| Lucknow | ×0.95 | −5% |
| Bhopal | ×0.93 | −7% |
| Indore | ×0.92 | −8% |
| Patna | ×0.90 | −10% |
| Other / Tier-3 | ×0.82 | −18% |

---

## 💰 2024 Base Rates (₹/sqft)

| Construction Type | Rate |
|-------------------|------|
| Residential – Economy | ₹1,800 |
| Residential – Standard | ₹2,500 |
| Residential – Premium | ₹3,500 |
| Residential – Luxury | ₹5,500 |
| Commercial – Office | ₹3,000 |
| Commercial – Retail/Shop | ₹2,200 |
| Commercial – Mall/Complex | ₹3,800 |
| Industrial – Warehouse | ₹1,200 |
| Industrial – Factory | ₹1,800 |
| Renovation – Partial | ₹900 |
| Renovation – Full | ₹1,600 |

*Source: CPWD Schedule of Rates 2024, NBO India, Industry Benchmarks*

---

## 🔧 Customization

### Change base rates
Edit `src/data/buildTypes.js` → `BUILD_TYPES` object

### Add a new city
Edit `src/data/cities.js`:
- Add to `CITY_INDEX` (for auto-detection)
- Add to `CITIES_LIST` (for the dropdown)

### Change accent color (gold → any)
Find and replace `amber-400` / `amber-600` in all `.jsx` files, or set a custom color in `tailwind.config.js`:
```js
colors: {
  accent: { DEFAULT: "#your-color" }
}
```

### Change calculation rates
Edit constants in `src/data/buildTypes.js`:
```js
export const GST_RATE       = 0.05;  // 5%
export const ARCHITECT_RATE = 0.06;  // 6%
export const CONTINGENCY    = 0.08;  // 8%
```

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Tailwind CSS v3 | Styling |
| react-icons | Icons (FaCalculator, MdLocationOn, etc.) |
| ipapi.co | Free IP geolocation (30k req/month, no key) |
| Google Fonts | Bebas Neue + Inter |

**No backend. No database. No API keys required.**

---

## 📄 License

Free to use and modify for personal and commercial projects.

---

## 🙋 FAQ

**Q: Do I need an API key for city detection?**
No. ipapi.co is used which provides 30,000 free requests/month with no signup.

**Q: What if the user's city is not in the list?**
The hook first tries exact city match, then state-level fallback. If neither matches, the user gets a manual dropdown to pick the closest city.

**Q: Is this calculator accurate?**
It uses real CPWD 2024 rates as a baseline. Actual costs vary ±12–18% based on contractor, soil type, material brand, and timeline. Always get quotes from licensed contractors.

**Q: Can I embed this calculator in my existing website?**
Yes. Run `npm run build`, then serve the `/build` folder from any subdirectory or iframe it into your site.