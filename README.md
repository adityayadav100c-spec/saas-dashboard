# SaaSFrame - High-Density SaaS Design Discovery Platform

**SaaSFrame** is a premium, minimalist gallery designed for founders and designers to explore high-fidelity SaaS interface patterns. Built with a focus on extreme information density and visual clarity, it provides a curated discovery experience through a Pinterest-style vertical grid.

![SaaSFrame Preview](https://saas-dashboard-one-navy.vercel.app/preview.png) *(Note: Add your actual screenshot here after pushing)*

## 🚀 Key Features

- **Pinterest-Style Vertical Masonry**: Optimized 3:4.5 aspect ratio cards for detailed full-page SaaS previews.
- **Extreme Information Density**: Custom global scaling ensures a professional "wide-angle" view at 100% native zoom (mimicking a 67% zoom experience).
- **45+ Unique Design Entries**: A diverse library across 11+ categories including Pricing, Blogs, Academy, Use Cases, Careers, and more.
- **Zero-Repetition Engine**: Dynamic ID-based CSS filtering ensures every non-premium asset has a unique color profile, saturation, and brightness.
- **Premium Collections**: Integrated high-fidelity screenshots for specific industry leaders like Profound (Careers, Pricing, Features, etc.).
- **Ultra-Minimalist UI**: A distraction-free, centered layout with smooth horizontal-scrolling category navigation.

## 🛠️ Tech Stack

- **Framework**: [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Vanilla CSS (Tailored for high-density responsiveness)
- **Deployment**: [Vercel](https://vercel.com/)

## 📂 Project Structure

```text
src/
├── data/
│   └── dashboards.js   # 45+ unique SaaS design entries
├── App.jsx             # Core logic & category filtering
├── App.css             # High-density scaling & Grid layout
└── main.jsx            # Entry point
public/
└── assets/             # High-fidelity screenshots & brand icons
```

## ⚙️ Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/saas-dashboard.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run development server:
   ```bash
   npm run dev
   ```

## 🌐 Deployment
The project is optimized for Vercel. To deploy:
```bash
npm install -g vercel
vercel --prod
```

---
Built with ❤️ for the SaaS Design Community.
