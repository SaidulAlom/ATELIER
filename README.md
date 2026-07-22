# ATELIER — Independent Digital Craft & 3D WebGL Studio

Atelier is an independent creative studio bridging Scandinavian structural order with Japanese digital precision. We design brand identities, 3D WebGL experiences, and spatial digital platforms.

---

## 🛠️ Tech Stack

- **Core**: React 19, TypeScript
- **Styling**: Vanilla CSS (TailwindCSS enabled for utility workflows)
- **Animations**: Motion, Lenis Smooth Scroll
- **Icons**: Lucide React
- **SEO & Metadata**: React Helmet Async

---

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository and navigate to the project directory:
   ```bash
   cd atelier-creative-studio
   ```

2. Install the package dependencies:
   ```bash
   npm install
   ```

3. Set up your local environment variables:
   Copy `.env.example` to `.env` (or `.env.local` if needed) and configure any environment variables.

---

## 💻 Development & Production

- **Start Local Server**: Run the development server (served on port 3000):
  ```bash
  npm run dev
  ```

- **Production Build**: Programmatically generates a fresh XML sitemap and compiles the assets for production deployment:
  ```bash
  npm run build
  ```

- **Preview Production Build**:
  ```bash
  npm run preview
  ```

- **Lint Code**:
  ```bash
  npm run lint
  ```

---

## 📁 Directory Structure

```
├── public/                  # Public static assets (robots.txt, sitemap.xml, social share images)
├── scripts/                 # Utility scripts (generate-sitemap.js)
├── src/
│   ├── components/          # Reusable UI & Layout Components (Hero, Navbar, ErrorBoundary)
│   ├── context/             # Global Context providers (EstimatorContext)
│   ├── data/                # Static data and mock portfolios (portfolioData.ts)
│   ├── App.tsx              # Main App entry and routing / SEO meta tags
│   ├── index.css            # Base stylesheet containing styling system
│   ├── main.tsx             # React entrypoint
│   └── types.ts             # Global TypeScript interface definitions
├── tsconfig.json            # TypeScript configuration
└── vite.config.ts           # Vite configuration file
```
