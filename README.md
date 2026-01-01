# Cosmo Pips - Premium Prop Trading Interface

A high-performance, cinematic landing page for a premium prop trading firm. Features a realistic black hole visualization, smooth scroll physics, and institutional-grade UI design.

![Cosmo Pips Hero](./public/blackhole.jpg)

## 🚀 Features

-   **Cinematic Hero**: React Three Fiber integration featuring a realistic black hole with accretion disk and moving starfield.
-   **Physics-Based Interaction**: Scroll-driven animations using Framer Motion (content gravity pull).
-   **Premium UI**: Glassmorphism, gradient typography, and golden-ratio layouts.
-   **Performance**: Optimized asset loading and efficient particle systems.

## 🛠 Tech Stack

-   **Core**: React 18, Vite
-   **3D / WebGL**: `@react-three/fiber`, `@react-three/drei`, Three.js
-   **Animation**: Framer Motion
-   **Styling**: Vanilla CSS (Variables + Flex/Grid)

## 📦 Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/your-username/cosmo-pips.git
    cd cosmo-pips
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Start Development Server**
    ```bash
    npm run dev
    ```

## 📂 Project Structure

```
src/
├── assets/          # Static assets (images handled by Vite)
├── components/
│   ├── BlackHoleBackground.jsx  # R3F Scene + Particles
│   ├── Hero.jsx                 # Main Hero UI + Scroll Logic
│   └── PricingSection.jsx       # Pricing Cards
├── App.jsx          # Main Layout
└── index.css        # Global Styles & Variables
public/
└── blackhole.jpg    # Core texture asset
```

## 🎨 Design System

-   **Primary Background**: Deep Indigo / Void Black (`#0B0B15`)
-   **Accent**: Pale Gold (`#F2D6A2`)
-   **Typography**: Inter (System UI fallback)

## 📄 License

MIT
