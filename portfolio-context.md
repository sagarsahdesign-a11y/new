# Portfolio Context

> **Repository note:** The active application is a **Vite + React + TypeScript** single-page application rooted at `index.html` → `src/main.tsx` → `src/app/App.tsx`, rendering components under `src/app/components/sagar/`. The repository also contains leftover files from an initial `Create Next App` scaffold (`app/`, `components/`, `next.config.ts`, `next-env.d.ts`, `eslint.config.mjs`) and unused intermediate components directly under `src/app/components/*.tsx`, none of which are imported by `src/main.tsx` or `src/app/App.tsx`.

---

## 1. Stack

- **Framework & Version:**
  - **React** `18.3.1` (`react` & `react-dom` `18.3.1` in `package.json` `peerDependencies` and installed at `18.3.1` in `package-lock.json`)
  - **Vite** `6.3.5` with `@vitejs/plugin-react` `4.7.0`
- **Router:**
  - `react-router` `7.13.0` is present in `package.json` `dependencies`, **but no router is configured or used**. Navigation and hero icon buttons use in-page smooth scrolling (`document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })`).
- **Language:**
  - **TypeScript** (`.ts` / `.tsx` source files, configured via `tsconfig.json` with `"jsx": "react-jsx"` and `"strict": true`; transpiled by Vite/esbuild, with no `typescript` package listed in `package.json`).
- **Styling Method:**
  - **Tailwind CSS v4** (`tailwindcss` `4.1.12` via `@tailwindcss/vite` `4.1.12`), imported in `src/styles/tailwind.css`
  - **CSS custom properties & `@theme` tokens** (`src/styles/tailwind.css`, `src/styles/theme.css`, `src/styles/index.css`, `src/styles/fonts.css`)
  - **Inline React `style={{ ... }}` objects** and **component-injected `<style>` tags** for media queries and `@keyframes` (`SagarHero.tsx`, `SagarProjects.tsx`, `SagarExperience.tsx`, `SagarLifeOutside.tsx`, `SagarPlayground.tsx`, `SagarFigMint.tsx`)
- **Animation Libraries:**
  - **`motion`** `12.23.24` (imported from `"motion/react"`: `motion`, `useScroll`, `useTransform`, `useInView`)
  - **CSS `@keyframes`** (`floatA`, `floatB`, `scrollL`, `scrollR`, `bob`, `bobRotate`, `float`, `typeKeyFm`, `cursorBlink`)
  - **HTML5 `<canvas>` `requestAnimationFrame` loops** (`WaveformCanvas` in `SagarPlayground.tsx`, `ConstellationCanvas` in `SagarConstellation.tsx`)

### Full `package.json`

```json
{
  "name": "@figma/my-make-file",
  "private": true,
  "version": "0.0.1",
  "type": "module",
  "scripts": {
    "build": "vite build",
    "dev": "vite"
  },
  "dependencies": {
    "@emotion/react": "11.14.0",
    "@emotion/styled": "11.14.1",
    "@mui/icons-material": "7.3.5",
    "@mui/material": "7.3.5",
    "@popperjs/core": "2.11.8",
    "@radix-ui/react-accordion": "1.2.3",
    "@radix-ui/react-alert-dialog": "1.1.6",
    "@radix-ui/react-aspect-ratio": "1.1.2",
    "@radix-ui/react-avatar": "1.1.3",
    "@radix-ui/react-checkbox": "1.1.4",
    "@radix-ui/react-collapsible": "1.1.3",
    "@radix-ui/react-context-menu": "2.2.6",
    "@radix-ui/react-dialog": "1.1.6",
    "@radix-ui/react-dropdown-menu": "2.1.6",
    "@radix-ui/react-hover-card": "1.1.6",
    "@radix-ui/react-label": "2.1.2",
    "@radix-ui/react-menubar": "1.1.6",
    "@radix-ui/react-navigation-menu": "1.2.5",
    "@radix-ui/react-popover": "1.1.6",
    "@radix-ui/react-progress": "1.1.2",
    "@radix-ui/react-radio-group": "1.2.3",
    "@radix-ui/react-scroll-area": "1.2.3",
    "@radix-ui/react-select": "2.1.6",
    "@radix-ui/react-separator": "1.1.2",
    "@radix-ui/react-slider": "1.2.3",
    "@radix-ui/react-slot": "1.1.2",
    "@radix-ui/react-switch": "1.1.3",
    "@radix-ui/react-tabs": "1.1.3",
    "@radix-ui/react-toggle-group": "1.1.2",
    "@radix-ui/react-toggle": "1.1.2",
    "@radix-ui/react-tooltip": "1.1.8",
    "class-variance-authority": "0.7.1",
    "clsx": "2.1.1",
    "cmdk": "1.1.1",
    "date-fns": "3.6.0",
    "embla-carousel-react": "8.6.0",
    "input-otp": "1.4.2",
    "lucide-react": "0.487.0",
    "motion": "12.23.24",
    "next-themes": "0.4.6",
    "react-day-picker": "8.10.1",
    "react-dnd": "16.0.1",
    "react-dnd-html5-backend": "16.0.1",
    "react-hook-form": "7.55.0",
    "react-popper": "2.3.0",
    "react-resizable-panels": "2.1.7",
    "react-responsive-masonry": "2.7.1",
    "react-router": "7.13.0",
    "react-slick": "0.31.0",
    "recharts": "2.15.2",
    "sonner": "2.0.3",
    "tailwind-merge": "3.2.0",
    "tw-animate-css": "1.3.8",
    "vaul": "1.1.2"
  },
  "devDependencies": {
    "@tailwindcss/vite": "4.1.12",
    "@vitejs/plugin-react": "4.7.0",
    "tailwindcss": "4.1.12",
    "vite": "6.3.5"
  },
  "peerDependencies": {
    "react": "18.3.1",
    "react-dom": "18.3.1"
  },
  "peerDependenciesMeta": {
    "react": {
      "optional": true
    },
    "react-dom": {
      "optional": true
    }
  },
  "pnpm": {
    "overrides": {
      "vite": "6.3.5"
    }
  }
}
```

---

## 2. File Tree (Excluding `node_modules`, `.next`, `.git`, `dist`)

```text
.
├── .gitignore
├── ATTRIBUTIONS.md
├── README.md
├── eslint.config.mjs
├── index.html
├── next-env.d.ts
├── next.config.ts
├── package-lock.json
├── package.json
├── postcss.config.mjs
├── tsconfig.json
├── vite.config.ts
├── app/
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AboutModal.module.css
│   ├── AboutModal.tsx
│   ├── AboutSection.module.css
│   ├── AboutSection.tsx
│   ├── BottomDock.module.css
│   ├── BottomDock.tsx
│   ├── Contact.module.css
│   ├── Contact.tsx
│   ├── ControlDock.module.css
│   ├── ControlDock.tsx
│   ├── DesignProcess.module.css
│   ├── DesignProcess.tsx
│   ├── Hero.module.css
│   ├── Hero.tsx
│   ├── Navigation.module.css
│   ├── Navigation.tsx
│   ├── OtherWork.module.css
│   ├── OtherWork.tsx
│   ├── ProjectList.module.css
│   ├── ProjectList.tsx
│   ├── RecentlyMade.module.css
│   ├── RecentlyMade.tsx
│   ├── ScrapbookHero.module.css
│   ├── ScrapbookHero.tsx
│   ├── StatsStrip.module.css
│   └── StatsStrip.tsx
├── guidelines/
│   └── Guidelines.md
├── public/
│   ├── NeverMine.mpeg
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
└── src/
    ├── main.tsx
    ├── app/
    │   ├── App.tsx
    │   └── components/
    │       ├── About.tsx
    │       ├── ExperienceSection.tsx
    │       ├── FeaturedProjects.tsx
    │       ├── Footer.tsx
    │       ├── FooterSection.tsx
    │       ├── Hero.tsx
    │       ├── HeroSection.tsx
    │       ├── LifeOutsideDesign.tsx
    │       ├── Nav.tsx
    │       ├── NavBar.tsx
    │       ├── ProjectsSection.tsx
    │       ├── RecentExperience.tsx
    │       ├── Testimonials.tsx
    │       ├── TestimonialsSection.tsx
    │       ├── figma/
    │       │   └── ImageWithFallback.tsx
    │       ├── sagar/
    │       │   ├── SagarAbout.tsx
    │       │   ├── SagarConstellation.tsx
    │       │   ├── SagarExperience.tsx
    │       │   ├── SagarFigMint.tsx
    │       │   ├── SagarFooter.tsx
    │       │   ├── SagarHero.tsx
    │       │   ├── SagarLifeOutside.tsx
    │       │   ├── SagarNav.tsx
    │       │   ├── SagarPlayground.tsx
    │       │   ├── SagarProjects.tsx
    │       │   └── SagarTestimonials.tsx
    │       └── ui/
    │           ├── accordion.tsx
    │           ├── alert-dialog.tsx
    │           ├── alert.tsx
    │           ├── aspect-ratio.tsx
    │           ├── avatar.tsx
    │           ├── badge.tsx
    │           ├── breadcrumb.tsx
    │           ├── button.tsx
    │           ├── calendar.tsx
    │           ├── card.tsx
    │           ├── carousel.tsx
    │           ├── chart.tsx
    │           ├── checkbox.tsx
    │           ├── collapsible.tsx
    │           ├── command.tsx
    │           ├── context-menu.tsx
    │           ├── dialog.tsx
    │           ├── drawer.tsx
    │           ├── dropdown-menu.tsx
    │           ├── form.tsx
    │           ├── hover-card.tsx
    │           ├── input-otp.tsx
    │           ├── input.tsx
    │           ├── label.tsx
    │           ├── menubar.tsx
    │           ├── navigation-menu.tsx
    │           ├── pagination.tsx
    │           ├── popover.tsx
    │           ├── progress.tsx
    │           ├── radio-group.tsx
    │           ├── resizable.tsx
    │           ├── scroll-area.tsx
    │           ├── select.tsx
    │           ├── separator.tsx
    │           ├── sheet.tsx
    │           ├── sidebar.tsx
    │           ├── skeleton.tsx
    │           ├── slider.tsx
    │           ├── sonner.tsx
    │           ├── switch.tsx
    │           ├── table.tsx
    │           ├── tabs.tsx
    │           ├── textarea.tsx
    │           ├── toggle-group.tsx
    │           ├── toggle.tsx
    │           ├── tooltip.tsx
    │           ├── use-mobile.ts
    │           └── utils.ts
    ├── assets/
    │   ├── 0033c2d4b781252e9c7ee89e0c761ca306759329.png
    │   ├── 00b6dec59285ff3053c477a9239e6741e78718c0.png
    │   ├── 012972d5c6bc9d5a2361fdea784a00c6bf5ddfc9.png
    │   ├── 01c7e2f59e2d2680989a0771941f48121069f41e.png
    │   ├── 026ff38b1f3abf38d6358a7002c46ba6d5e86737.png
    │   ├── 04394adaeefdec28605b45cb1e77c2f76796c480.png
    │   ├── 09191613b3d8b81e3e5a95e0755937866aae28cc.png
    │   ├── 1425c6c587a9f1a9a59917b6089716e183ea714f.png
    │   ├── 18c5cec33425add558dfbb8c16d57564f953de5e.png
    │   ├── 1ae0073a255b17da6f7c81c3fb7abd4489fca916.png
    │   ├── 1de46150cfc2ea5b7dfb98f725360b6e3aa45cc5.png
    │   ├── 1efe2cbd764d6e03e4d27eeba2307afaa0634bca.png
    │   ├── 1f205bbc9e941684def733c865e09cc52bf6876a.png
    │   ├── 1fbcfeb6c960eba6c55d01acecee11a278bc09f0.png
    │   ├── 22ade8d2b73f58a2f49eeb946960b9458f8b0a98.png
    │   ├── 230f4304ac00955bf1fe4c8a6fdeea4e696eae7a.png
    │   ├── 27d9378fe27046308bcc49355d29b38694bf19a5.png
    │   ├── 2980dee8ed05ee1f5c4c6b63e6a9386db71e0bca.png
    │   ├── 29b2e23130e4590be91d014703246c1ef24e6b17.png
    │   ├── 2ab8dd69ceedc3c3f61b6274d73022f70de9c602.png
    │   ├── 3c9dad2207e2d5b75bd46db49fbc1432ea081f08.png
    │   ├── 431eb795336bfd99c8210ab1dd1ccd27d77a59ff.png
    │   ├── 4485d99096aab77fdde56c7d6f44444d7b2ef6dd.png
    │   ├── 46fefed669cf3eb23c702182ca711650c13b3588.png
    │   ├── 4712c9125d9d13db9b9289cf2020ce7b6e016560.png
    │   ├── 4875d2e7eace8935728c8128fe0300301e18efbf.png
    │   ├── 4a9cb22691ece11105e62799b0bbb5c4d302a93a.png
    │   ├── 4bd75fe7ae820ef20dd6d377eb72da0d8e14b6fd.png
    │   ├── 519de0ccb698c64920d0a3f223e35a8f3111dd25.png
    │   ├── 52b02a43db4d0613ecf46e3dd610007591a2dbe4.png
    │   ├── 567ac253bc83d841a8adec89c72ee783c3fc9803.png
    │   ├── 62c397b1be5011aebbca1886bdc71fb27440f90c.png
    │   ├── 67194e1bcf056a5eff239b9c81607727e39a13de.png
    │   ├── 767cc9fe78b28d4b7a2f0b8240e796c8a7999346.png
    │   ├── 787a1a5c0e9adcb33359850870cf38663c54fc58.png
    │   ├── 79573ae9e98852f0503dd9704bf9fae7f19562fd.png
    │   ├── 79e2d3cd3a8658509f09a44bb9217d387fe510a6.png
    │   ├── 7fa1ee64d0e1f4dc989e5d47803a8fb271f9d50d.png
    │   ├── 845c13492368db496bb2a75bcedbb2e05134f0a8.png
    │   ├── 8c9d69c91b92f94c80a941015532e695f50ede2d.png
    │   ├── 9010ead2ba0dca5c33776b9cfc2add11c7f93a59.png
    │   ├── 9236c2d6a034f212af7d6ffc05b73f453d70894c.png
    │   ├── 92aa6d265148f4813d771992ee22acab3f0fce3e.png
    │   ├── 9c2227835aaa01243b24b463034a2d710c91c77b.png
    │   ├── a4cf8aee1656fa2ff54c13e29216281cc27a3d80.png
    │   ├── ad57675cce8614b44d61408bb1d546ead2f05e52.png
    │   ├── ad854c242a61ae849a8a7a8de39307b07a39aa20.png
    │   ├── b5da16428fd57052fe1ddcf6fc8d149c11822dc3.png
    │   ├── b6254da6e2e690988c982164ca7194b24eb2ffac.png
    │   ├── b92a68308a31e9eee1752213d02035a38319fa46.png
    │   ├── bb5eef39212ed007cdcc41bac8fd4f0e9c522973.png
    │   ├── c007528ca91c0694c1ee162934d636285bb083b4.png
    │   ├── d2524d801c3743605cf3c8728fe6cf405f782f9c.png
    │   ├── d604c8a8d23af8137f3d6b265a23d821c503aadd.png
    │   ├── dcca9822008dc34a13e6d29a65d8d7bf936d9147.png
    │   ├── df145e0067fa1cddf0f9d314de888d5203bb090d.png
    │   ├── df1bf0409692241670bb9a98e6ec49904830903b.png
    │   ├── e6f5d788ee96f2e4db1a95be56525d9ddd4b6768.png
    │   ├── e8bfc3bc7614338cb498d981a9fef2015f28d49e.png
    │   ├── efcf8d3ccabff3d07e55a45c966ffea5cbf49f4c.png
    │   ├── f23b46e2fd0c522000351f0f4abbb26b2ba30181.png
    │   ├── f23cf57a7bbc3d2ec5edbc6ad1a927bd1aff3a5a.png
    │   ├── f29067c132d1932ae29da5f217121e73b213c75f.png
    │   └── f29aabe7e51253dac11c192c22993334a24b102a.png
    ├── imports/
    │   ├── Laptop-29-682.tsx
    │   ├── Laptop.tsx
    │   ├── svg-17p0nvqqsx.ts
    │   ├── svg-mfsbzvon4f.ts
    │   ├── svg-s0g1r.tsx
    │   └── svg-xbepm.tsx
    └── styles/
        ├── fonts.css
        ├── index.css
        ├── tailwind.css
        └── theme.css
```

---

## 3. Full, Unshortened Code of Key Files

### HTML Shell (`index.html`)

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Sagar Shah — UX Design Portfolio</title>
    <meta name="description" content="Security nerd who designs things that actually work. UX Design Portfolio by Sagar Shah." />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### App Entry File (`src/main.tsx`)

```tsx

  import { createRoot } from "react-dom/client";
  import App from "./app/App.tsx";
  import "./styles/index.css";

  createRoot(document.getElementById("root")!).render(<App />);
  
```

### Routing / Layout (`src/app/App.tsx`)

```tsx
import { SagarNav } from './components/sagar/SagarNav';
import { SagarHero } from './components/sagar/SagarHero';
import { SagarProjects } from './components/sagar/SagarProjects';
import { SagarExperience } from './components/sagar/SagarExperience';
import { SagarLifeOutside } from './components/sagar/SagarLifeOutside';
import { SagarPlayground } from './components/sagar/SagarPlayground';
import { SagarConstellation } from './components/sagar/SagarConstellation';
import { SagarFigMint } from './components/sagar/SagarFigMint';
import { SagarAbout } from './components/sagar/SagarAbout';
import { SagarTestimonials } from './components/sagar/SagarTestimonials';
import { SagarFooter } from './components/sagar/SagarFooter';

export default function App() {
  return (
    <>
      <SagarNav />
      <SagarHero />
      <SagarProjects />
      <SagarExperience />
      <SagarLifeOutside />
      <SagarPlayground />
      <SagarConstellation />
      <SagarFigMint />
      <SagarAbout />
      <SagarTestimonials />
      <SagarFooter />
    </>
  );
}
```

### Navbar (`src/app/components/sagar/SagarNav.tsx`)

```tsx
import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export function SagarNav() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      {/* Scroll progress */}
      <motion.div
        className="absolute top-0 left-0 h-[2px] bg-[#fe6301] z-50 origin-left"
        style={{ scaleX: progressScaleX, width: "100%" }}
      />

      <motion.div
        className={`absolute inset-0 bg-[rgba(247,247,247,0.92)] backdrop-blur-[12px] transition-all duration-300 ${scrolled ? "shadow-[0_1px_0_#e8e8e8]" : ""}`}
      />

      <div className="relative max-w-[1400px] mx-auto px-8 h-[56px] flex items-center justify-between">
        {/* Logo — sagar shah */}
        <button
          onClick={() => scrollTo("hero")}
          className="flex flex-col leading-tight hover:opacity-70 transition-opacity"
        >
          <span
            className="text-[15px] font-bold text-black tracking-[-0.5px]"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            sagar
          </span>
          <span
            className="text-[15px] font-bold text-black tracking-[-0.5px]"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            shah
          </span>
        </button>

        {/* Right — Figma icon + Resume pill + Let's Talk pill */}
        <div className="flex items-center gap-2.5">
          {/* Figma colorful icon */}
          <div className="w-[38px] h-[38px] flex items-center justify-center">
            <svg width="22" height="32" viewBox="0 0 38 57" fill="none">
              <path d="M19 28.5a9.5 9.5 0 1 1 0-19h9.5v19H19z" fill="#1ABCFE" />
              <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0ACF83" />
              <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262" />
              <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E" />
              <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF" />
            </svg>
          </div>

          {/* Resume pill */}
          <motion.a
            href="https://drive.google.com/file/d/14h3tJdt53D2hXQq6d3jlFpNO55HU79yz/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="bg-white border border-[#d0d0d0] rounded-full px-5 h-[36px] text-[13px] font-medium text-black tracking-[-0.3px] flex items-center"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Resume
          </motion.a>

          {/* Let's Talk pill */}
          <motion.a
            href="mailto:sagar.sah.design@gmail.com"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="bg-[#313131] text-white rounded-full px-5 h-[36px] flex items-center text-[13px] font-medium tracking-[-0.3px]"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Let's Talk!
          </motion.a>
        </div>
      </div>
    </motion.header>
  );
}
```

### Footer (`src/app/components/sagar/SagarFooter.tsx`)

```tsx
import { useRef } from "react";
import { motion, useInView } from "motion/react";
import svgPaths from "../../../imports/svg-17p0nvqqsx";

export function SagarFooter() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const contacts = [
    {
      icon: (
        <svg width="20" height="16" viewBox="0 0 22 16.96" fill="none">
          <path d={svgPaths.p2bc43d00} fill="#525252" fillOpacity="0.85" />
        </svg>
      ),
      label: "sagar.sah.design@gmail.com",
      href: "mailto:sagar.sah.design@gmail.com",
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
          <path d={svgPaths.p3c621200} fill="#525252" fillOpacity="0.85" />
        </svg>
      ),
      label: "+91 74162 92404",
      href: "tel:+917416292404",
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" stroke="#525252" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="4" cy="4" r="2" stroke="#525252" strokeWidth="1.5" fill="none" />
        </svg>
      ),
      label: "Linkedin",
      href: "https://www.linkedin.com/in/sagar-shah-389980319/",
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="5" stroke="#525252" strokeWidth="1.5" fill="none" />
          <circle cx="12" cy="12" r="4" stroke="#525252" strokeWidth="1.5" fill="none" />
          <circle cx="17.5" cy="6.5" r="1" fill="#525252" />
        </svg>
      ),
      label: "Instagram",
      href: "https://www.instagram.com/sagaruiux.1/",
    },
  ];

  return (
    <footer className="py-10 px-8 bg-[#f7f7f7] border-t border-[#e8e8e8]">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4"
        >
          {contacts.map((c, i) => (
            <motion.a
              key={i}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-5 py-2.5 bg-white border border-[#e8e8e8] rounded-full"
              style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
            >
              {c.icon}
              <span
                className="text-[14px] text-[#525252] font-medium tracking-[-0.4px]"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {c.label}
              </span>
            </motion.a>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="border-t border-[#e8e8e8] mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[13px] text-[#8b8b8b]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            © 2025 Sagar Shah · All rights reserved
          </p>
          <p className="text-[13px] text-[#8b8b8b]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            UI/UX Designer · B.Tech @ JNTUK
          </p>
        </div>
      </div>
    </footer>
  );
}
```

### "Featured Projects" Section, Project Card Component, and Project Data (`src/app/components/sagar/SagarProjects.tsx`)

All three (`projects` data array + `ProjectData` interface, `ProjectCard` component, and `SagarProjects` section) live in `src/app/components/sagar/SagarProjects.tsx`:

```tsx
import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";

import imgZenTrade from "figma:asset/52b02a43db4d0613ecf46e3dd610007591a2dbe4.png";
import imgMountainBrew from "figma:asset/431eb795336bfd99c8210ab1dd1ccd27d77a59ff.png";
import imgAirX from "figma:asset/1f205bbc9e941684def733c865e09cc52bf6876a.png";
import imgActivePulse from "figma:asset/a4cf8aee1656fa2ff54c13e29216281cc27a3d80.png";

/* ——————————————————————————————————
   CSS for responsive breakpoints
   —————————————————————————————————— */
const projectsCSS = `
.projects-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
@media (max-width: 768px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
  .project-card-thumb {
    height: 220px !important;
  }
  .project-card-title-overlay {
    font-size: 26px !important;
  }
}
`;

/* ——————————————————————————————————
   Card data
   —————————————————————————————————— */
interface ProjectData {
  id: string;
  title: string;
  category: string;
  studyLabel: string;
  image: string;
  fallbackBg: string;
  bottomCategory: string;
  bottomTitle: string;
  link: string;
}

const projects: ProjectData[] = [
  {
    id: "zentrade",
    title: "ZenTrade",
    category: "A TRADING APP",
    studyLabel: "UI Case Study",
    image: imgZenTrade,
    fallbackBg: "#1a3a8f",
    bottomCategory: "SEAMLESS TRADING PLATFORM",
    bottomTitle: "ZenTrade",
    link: "https://www.behance.net/gallery/217897807/ZenTrade-Trading-App-Ui-Design",
  },
  {
    id: "mountainbrew",
    title: "Mountain\nBrew",
    category: "CAFE MOBILE APP",
    studyLabel: "UI Case Study",
    image: imgMountainBrew,
    fallbackBg: "#1e2d5a",
    bottomCategory: "CAFE MOBILE APP CASE STUDY",
    bottomTitle: "Mountain Brew",
    link: "https://www.behance.net/gallery/213575215/Cafe-Mobile-App-Case-Study",
  },
  {
    id: "airx",
    title: "AirX",
    category: "AIRLINE WEBSITE",
    studyLabel: "UI Case Study",
    image: imgAirX,
    fallbackBg: "#2563eb",
    bottomCategory: "PREDICT WEBSITE REDESIGN",
    bottomTitle: "AirX",
    link: "https://www.behance.net/gallery/217897693/AirX-Airline-Website-Design",
  },
  {
    id: "activepulse",
    title: "ActivePulse",
    category: "FITNESS APP",
    studyLabel: "UI Case Study",
    image: imgActivePulse,
    fallbackBg: "#dc2626",
    bottomCategory: "HUGGL 2.0 · CASE STUDY",
    bottomTitle: "ActivePulse",
    link: "https://www.behance.net/gallery/204619533/ActivePulse-Fitness-Tracking-App-design",
  },
];

/* ——————————————————————————————————
   Single project card
   —————————————————————————————————— */
function ProjectCard({ p, index }: { p: ProjectData; index: number }) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const openLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(p.link, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: (index % 2) * 0.12 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={openLink}
      style={{
        borderRadius: 22,
        overflow: "hidden",
        cursor: "pointer",
        transition: "transform 0.3s cubic-bezier(0.23,1,0.32,1), box-shadow 0.3s cubic-bezier(0.23,1,0.32,1)",
        transform: hovered ? "translateY(-8px)" : "translateY(0)",
        boxShadow: hovered
          ? "0 20px 50px rgba(0,0,0,0.15)"
          : "0 2px 12px rgba(0,0,0,0.06)",
      }}
    >
      {/* ─── Thumbnail area ─── */}
      <div
        className="project-card-thumb"
        style={{
          height: 280,
          position: "relative",
          overflow: "hidden",
          background: imgError ? `linear-gradient(135deg, ${p.fallbackBg}, ${p.fallbackBg}dd)` : undefined,
        }}
      >
        {/* Background image */}
        {!imgError && (
          <img
            src={p.image}
            alt={p.bottomTitle}
            onError={() => setImgError(true)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              transition: "transform 0.5s cubic-bezier(0.23,1,0.32,1)",
              transform: hovered ? "scale(1.05)" : "scale(1)",
            }}
          />
        )}

        {/* Gradient overlay — always visible */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.25) 100%)",
            pointerEvents: "none",
          }}
        />

        {/* Category tags top-left */}
        <div style={{ position: "absolute", top: 14, left: 14, display: "flex", gap: 6 }}>
          <span
            style={{
              background: "rgba(255,255,255,0.2)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              color: "white",
              fontSize: 11,
              padding: "4px 10px",
              borderRadius: 999,
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 500,
            }}
          >
            {p.category}
          </span>
          <span
            style={{
              background: "rgba(255,255,255,0.2)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              color: "white",
              fontSize: 11,
              padding: "4px 10px",
              borderRadius: 999,
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 500,
            }}
          >
            {p.studyLabel}
          </span>
        </div>

        {/* No text overlay — images already contain project names */}
      </div>

      {/* ─── Card bottom section ─── */}
      <div
        style={{
          background: "white",
          padding: "16px 18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <p
            style={{
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#999",
              margin: 0,
              fontFamily: "'Inter', 'DM Sans', sans-serif",
              fontWeight: 500,
            }}
          >
            {p.bottomCategory}
          </p>
          <p
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: "rgb(49,49,49)",
              margin: "4px 0 0",
              fontFamily: "'DM Sans', sans-serif",
              letterSpacing: "-0.02em",
            }}
          >
            {p.bottomTitle}
          </p>
        </div>

        {/* Arrow circle */}
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            border: "1.5px solid #e0e0e0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            transition: "all 0.25s ease",
            background: hovered ? "rgb(49,49,49)" : "transparent",
            cursor: "pointer",
          }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M2 7h10M8 3l4 4-4 4"
              stroke={hovered ? "white" : "#313131"}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ transition: "stroke 0.25s ease" }}
            />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}

/* ——————————————————————————————————
   Projects section
   —————————————————————————————————— */
export function SagarProjects() {
  const headerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <>
      <style>{projectsCSS}</style>
      <section
        id="projects"
        style={{
          padding: "80px 24px",
          background: "#f7f7f7",
          borderTop: "1px solid #e8e8e8",
        }}
      >
        <div style={{ maxWidth: 1040, margin: "0 auto" }}>
          {/* Header row */}
          <div
            ref={headerRef}
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              marginBottom: 36,
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2
                style={{
                  fontSize: 32,
                  color: "rgb(49,49,49)",
                  letterSpacing: "-0.04em",
                  margin: 0,
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600,
                }}
              >
                Featured Projects
              </h2>
              <p
                style={{
                  fontSize: 16,
                  color: "#8b8b8b",
                  letterSpacing: "-0.02em",
                  margin: "4px 0 0",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                Blood, sweat, and tears were sacrificed
              </p>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              onClick={() => window.open("https://www.behance.net/shubhamsah6", "_blank", "noopener,noreferrer")}
              style={{
                background: "rgb(49,49,49)",
                color: "white",
                borderRadius: 999,
                padding: "10px 22px",
                fontSize: 14,
                fontWeight: 500,
                fontFamily: "'DM Sans', sans-serif",
                border: "none",
                cursor: "pointer",
                letterSpacing: "-0.02em",
                transition: "transform 0.2s ease, opacity 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.04)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              See All
            </motion.button>
          </div>

          {/* 2×2 grid */}
          <div className="projects-grid">
            {projects.map((p, i) => (
              <ProjectCard key={p.id} p={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
```

---

## 4. Behance Links: Exact File & Line Numbers

- **ZenTrade link definition:**
  - **File:** `src/app/components/sagar/SagarProjects.tsx`
  - **Line 56:** `link: "https://www.behance.net/gallery/217897807/ZenTrade-Trading-App-Ui-Design",` (inside the `zentrade` object spanning lines 47–57)
- **Click handler used by ZenTrade and all other project cards:**
  - **File:** `src/app/components/sagar/SagarProjects.tsx`
  - **Lines 98–101:**
    ```tsx
    const openLink = (e: React.MouseEvent) => {
      e.stopPropagation();
      window.open(p.link, "_blank", "noopener,noreferrer");
    };
    ```
  - **Line 110:** `onClick={openLink}` attached to the outer `<motion.div>` wrapper of `ProjectCard`, so clicking anywhere on a card opens `p.link` in a new tab (`_blank`, `noopener,noreferrer`).
- **Other project cards (same `projects` array & `ProjectCard` `openLink` handler in `src/app/components/sagar/SagarProjects.tsx`):**
  - **Mountain Brew:** Line 67 — `link: "https://www.behance.net/gallery/213575215/Cafe-Mobile-App-Case-Study",` (object lines 58–68)
  - **AirX:** Line 78 — `link: "https://www.behance.net/gallery/217897693/AirX-Airline-Website-Design",` (object lines 69–79)
  - **ActivePulse:** Line 89 — `link: "https://www.behance.net/gallery/204619533/ActivePulse-Fitness-Tracking-App-design",` (object lines 80–90)
- **"See All" button in the Featured Projects header:**
  - **Line 334:** `onClick={() => window.open("https://www.behance.net/shubhamsah6", "_blank", "noopener,noreferrer")}`

---

## 5. Design Tokens, Tailwind Config, and Global CSS

### Tailwind & PostCSS Configuration

Tailwind CSS v4 (`@tailwindcss/vite` `4.1.12`) is configured **CSS-first** inside `src/styles/tailwind.css` and `src/styles/theme.css` (there is no `tailwind.config.js` or `tailwind.config.ts`). `postcss.config.mjs` is intentionally empty:

#### `postcss.config.mjs`

```js
/**
 * PostCSS Configuration
 *
 * Tailwind CSS v4 (via @tailwindcss/vite) automatically sets up all required
 * PostCSS plugins — you do NOT need to include `tailwindcss` or `autoprefixer` here.
 *
 * This file only exists for adding additional PostCSS plugins, if needed.
 * For example:
 *
 * import postcssNested from 'postcss-nested'
 * export default { plugins: [postcssNested()] }
 *
 * Otherwise, you can leave this file empty.
 */
export default {}
```

#### `src/styles/tailwind.css`

```css
@import 'tailwindcss' source(none);
@source '../**/*.{js,ts,jsx,tsx}';

@theme {
  --color-bg: #f7f7f7;
  --color-primary: rgb(49, 49, 49);
  --color-orange: rgb(254, 99, 1);
  --color-gray-muted: rgb(139, 139, 139);
  --color-border: #e8e8e8;
  --color-card-white: #ffffff;

  --font-sans: 'DM Sans', sans-serif;
  --font-inter: 'Inter', sans-serif;
}
```

#### `src/styles/theme.css`

```css
@custom-variant dark (&:is(.dark *));

:root {
  --font-size: 16px;
  --background: #ffffff;
  --foreground: oklch(0.145 0 0);
  --card: #ffffff;
  --card-foreground: oklch(0.145 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);
  --primary: #030213;
  --primary-foreground: oklch(1 0 0);
  --secondary: oklch(0.95 0.0058 264.53);
  --secondary-foreground: #030213;
  --muted: #ececf0;
  --muted-foreground: #717182;
  --accent: #e9ebef;
  --accent-foreground: #030213;
  --destructive: #d4183d;
  --destructive-foreground: #ffffff;
  --border: rgba(0, 0, 0, 0.1);
  --input: transparent;
  --input-background: #f3f3f5;
  --switch-background: #cbced4;
  --font-weight-medium: 500;
  --font-weight-normal: 400;
  --ring: oklch(0.708 0 0);
  --chart-1: oklch(0.646 0.222 41.116);
  --chart-2: oklch(0.6 0.118 184.704);
  --chart-3: oklch(0.398 0.07 227.392);
  --chart-4: oklch(0.828 0.189 84.429);
  --chart-5: oklch(0.769 0.188 70.08);
  --radius: 0.625rem;
  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.145 0 0);
  --sidebar-primary: #030213;
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.97 0 0);
  --sidebar-accent-foreground: oklch(0.205 0 0);
  --sidebar-border: oklch(0.922 0 0);
  --sidebar-ring: oklch(0.708 0 0);
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --card: oklch(0.145 0 0);
  --card-foreground: oklch(0.985 0 0);
  --popover: oklch(0.145 0 0);
  --popover-foreground: oklch(0.985 0 0);
  --primary: oklch(0.985 0 0);
  --primary-foreground: oklch(0.205 0 0);
  --secondary: oklch(0.269 0 0);
  --secondary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.269 0 0);
  --muted-foreground: oklch(0.708 0 0);
  --accent: oklch(0.269 0 0);
  --accent-foreground: oklch(0.985 0 0);
  --destructive: oklch(0.396 0.141 25.723);
  --destructive-foreground: oklch(0.637 0.237 25.331);
  --border: oklch(0.269 0 0);
  --input: oklch(0.269 0 0);
  --ring: oklch(0.439 0 0);
  --font-weight-medium: 500;
  --font-weight-normal: 400;
  --chart-1: oklch(0.488 0.243 264.376);
  --chart-2: oklch(0.696 0.17 162.48);
  --chart-3: oklch(0.769 0.188 70.08);
  --chart-4: oklch(0.627 0.265 303.9);
  --chart-5: oklch(0.645 0.246 16.439);
  --sidebar: oklch(0.205 0 0);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.488 0.243 264.376);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.269 0 0);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(0.269 0 0);
  --sidebar-ring: oklch(0.439 0 0);
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-input-background: var(--input-background);
  --color-switch-background: var(--switch-background);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }

  body {
    @apply bg-background text-foreground;
    scroll-behavior: smooth;
  }

  html {
    font-size: var(--font-size);
    scroll-behavior: smooth;
  }

  /**
  * Default typography styles for HTML elements (h1-h4, p, label, button, input).
  * These are in @layer base, so Tailwind utility classes (like text-sm, text-lg) automatically override them.
  */

  h1 {
    font-size: var(--text-2xl);
    font-weight: var(--font-weight-medium);
    line-height: 1.5;
  }

  h2 {
    font-size: var(--text-xl);
    font-weight: var(--font-weight-medium);
    line-height: 1.5;
  }

  h3 {
    font-size: var(--text-lg);
    font-weight: var(--font-weight-medium);
    line-height: 1.5;
  }

  h4 {
    font-size: var(--text-base);
    font-weight: var(--font-weight-medium);
    line-height: 1.5;
  }

  label {
    font-size: var(--text-base);
    font-weight: var(--font-weight-medium);
    line-height: 1.5;
  }

  button {
    font-size: var(--text-base);
    font-weight: var(--font-weight-medium);
    line-height: 1.5;
  }

  input {
    font-size: var(--text-base);
    font-weight: var(--font-weight-normal);
    line-height: 1.5;
  }
}
```

#### Global CSS (`src/styles/index.css`)

```css
@import './tailwind.css';

/* ── Global ── */
html {
    scroll-behavior: smooth;
}

body {
    font-family: 'DM Sans', sans-serif;
    background: #f7f7f7;
    color: rgb(49, 49, 49);
    margin: 0;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
}

/* ── Marquee keyframes ── */
@keyframes scrollL {
    0% {
        transform: translateX(0);
    }

    100% {
        transform: translateX(-50%);
    }
}

@keyframes scrollR {
    0% {
        transform: translateX(-50%);
    }

    100% {
        transform: translateX(0);
    }
}

/* ── Floating bob ── */
@keyframes bob {

    0%,
    100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-10px);
    }
}

@keyframes bobRotate {

    0%,
    100% {
        transform: translateY(0) rotate(7deg);
    }

    50% {
        transform: translateY(-12px) rotate(7deg);
    }
}

@keyframes float {

    0%,
    100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-14px);
    }
}
```

#### `src/styles/fonts.css`

```css
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400;1,9..40,500;1,9..40,600&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&family=Caveat:wght@400;700&display=swap');
```

*(Note: `src/styles/index.css` imports `./tailwind.css`, while `index.html` loads Google Fonts `DM Sans` and `Inter` directly via `<link>`.)*

### Summary of Active Design Tokens (`src/styles/tailwind.css`, `src/styles/index.css`, and `src/app/components/sagar/*.tsx`)

- **Colors:**
  - Page background: `#f7f7f7` (`--color-bg`), `#ffffff` (`SagarConstellation` section), `#fafafa` (`SagarConstellation` canvas), dark sections (`SagarLifeOutside` / `SagarPlayground` cards)
  - Primary ink / charcoal: `rgb(49, 49, 49)` / `#313131` (`--color-primary`), `#000000` (headings/nav), `#333333`, `#525252` (footer labels)
  - Accent orange: `#fe6301` / `rgb(254, 99, 1)` (`--color-orange`), gradient `linear-gradient(135deg, #fe6301 0%, #ff8533 100%)` (Experience featured card)
  - Secondary accents: `rgb(193, 238, 252)` (hero `"work"` highlight), `rgb(74, 119, 255)` / `#4A77FF` (`"Sagar"` cursor badge)
  - Muted text: `#8b8b8b` / `rgb(139, 139, 139)` (`--color-gray-muted`), `#999999`, `#828282`, `#787878`, `#6e6e6e`
  - Borders & subtle surfaces: `#e8e8e8` (`--color-border`), `#ececec`, `#e0e0e0`, `#d0d0d0`, `#d6d6d6`, `#f0f0f0`, `#f5f5f5`, `rgb(39, 39, 39)` (dark cards / vinyl player)
  - Project fallback gradients: `#1a3a8f` (ZenTrade), `#1e2d5a` (Mountain Brew), `#2563eb` (AirX), `#dc2626` (ActivePulse)
  - Retro Macintosh / FigMint palette: `#e8e4d8`, `#d6d2c6`, `#c2beb4`, `#f0ede4`, `#dedad0`, `#c8c4b8`, `#ece8de`, `#a8a49a`, `#2a2a2a`, `#444444`
- **Fonts:**
  - Primary display & body: `'DM Sans', sans-serif` (`--font-sans`), loaded via Google Fonts in `index.html` (`opsz 9..40`, `wght 100..1000`, italic & normal)
  - Secondary UI / testimonials: `'Inter', sans-serif` (`--font-inter`)
  - Handwritten accent: `'Caveat', cursive` (used in `SagarAbout.tsx` `"Siuuu"` annotation)
  - Monospace (FigMint CRT / Playground): `'Courier New', monospace`, `monospace`
- **Border Radius:**
  - Pills / circular buttons: `999px` / `rounded-full` / `50%`
  - Major cards / containers: `24px` (Experience orange card), `22px` (Project cards), `20px` (Experience small cards, Playground cards, Life Outside), `18px` (Vinyl player, CMD card, Constellation canvas, Testimonial cards), `14px` (Mobile CMD chip), `12px` (Hero nav boxes, About Connect button), `10px` (Z card, waveform container), `8px` (`Sagar` pill, About avatar), `7px` (`work` highlight), `2px`–`3px` (progress bar, FigMint keys)
  - Phone mockup (`SagarAbout.tsx`): `33px` outer (`26px` inner card)
- **Shadows:**
  - Project card default: `0 2px 12px rgba(0,0,0,0.06)`
  - Project card hover: `0 20px 50px rgba(0,0,0,0.15)`
  - Experience small card hover: `0 6px 20px rgba(0,0,0,0.08)`
  - Hero CMD floating card: `0 8px 24px rgba(0,0,0,0.2)` (mobile `0 4px 14px rgba(0,0,0,0.18)`)
  - Hero Vinyl player: `0 8px 28px rgba(0,0,0,0.22)`
  - Hero nav boxes: `0 2px 8px rgba(0,0,0,0.06)`
  - About phone mockup: `0 10px 58px rgba(94,94,94,0.17)` (`shadow-[0_10px_58px_rgba(94,94,94,0.17)]`)
  - Testimonial card: `0 0.89px 20px -21.34px rgba(0,0,0,0.13)`
  - Footer contact pills: `0 2px 8px rgba(0,0,0,0.04)`
  - Navbar scrolled divider: `0 1px 0 #e8e8e8` (`shadow-[0_1px_0_#e8e8e8]`)
  - Playground vinyl disc: `0 0 0 8px #252525, 0 0 0 10px #333, inset 0 0 20px rgba(0,0,0,0.8)`
- **Spacing & Container Widths:**
  - Narrow content sections (`SagarProjects`, `SagarExperience`, `SagarLifeOutside`, `SagarPlayground`, `SagarConstellation`, `SagarFigMint`): `maxWidth: 1040` (`1040px`, centered with `margin: "0 auto"`, section padding typically `80px 24px` or `72px 24px`)
  - Wide layout sections (`SagarNav`, `SagarAbout`, `SagarTestimonials`, `SagarFooter`): `max-w-[1400px] mx-auto px-8` (`1400px`, vertical padding `py-20` / `py-10`, navbar height `56px`)
  - Grid / card gaps: `20px` (`projects-grid`), `32px` (`exp-grid`), `16px` (`pg-grid`, `gap-4`), `14px` / `12px` (`exp-small-cards`), `56px` (`fm-outer`)
- **Breakpoints:**
  - Custom CSS `@media` breakpoints in `src/app/components/sagar/*.tsx`:
    - `max-width: 900px` (`SagarFigMint.tsx`)
    - `max-width: 768px` (`SagarHero.tsx`, `SagarProjects.tsx`, `SagarExperience.tsx`, `SagarLifeOutside.tsx`, `SagarPlayground.tsx`)
    - `max-width: 480px` (`SagarHero.tsx`, `SagarFigMint.tsx`)
    - `max-width: 400px` (`SagarExperience.tsx`)
  - Tailwind CSS responsive prefixes: `sm:` (`640px`) and `lg:` (`1024px`) in `SagarAbout.tsx`, `SagarTestimonials.tsx`, and `SagarFooter.tsx`

---

## 6. Where Images Are Stored and How They Are Imported

- **Storage location:**
  - Content-hashed PNG assets used by the Vite app are stored in `src/assets/` (64 `.png` files).
  - Static files in `public/` (`NeverMine.mpeg` audio used by `VinylPlayer` and `SagarPlayground`, plus leftover SVG files `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`) are served from `/`.
- **Import mechanism:**
  - Components import images using the custom `figma:asset/<filename>.png` specifier.
  - `vite.config.ts` registers a custom Vite plugin (`figmaAssetPlugin`) that resolves `figma:asset/...` to `src/assets/...`:

#### `vite.config.ts`

```ts
import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'

// Plugin to resolve figma:asset/ imports to actual files in src/assets/
function figmaAssetPlugin(): Plugin {
  return {
    name: 'figma-asset-resolver',
    enforce: 'pre',
    resolveId(source) {
      if (source.startsWith('figma:asset/')) {
        const filename = source.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src', 'assets', filename)
      }
      return null
    },
  }
}

export default defineConfig({
  plugins: [
    figmaAssetPlugin(),
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
```

- **Active `figma:asset/` imports across `src/app/components/sagar/`:**
  - `SagarHero.tsx`:
    - `imgCartoonMan` ← `figma:asset/67194e1bcf056a5eff239b9c81607727e39a13de.png`
    - `imgMusic` ← `figma:asset/1efe2cbd764d6e03e4d27eeba2307afaa0634bca.png`
    - `imgVinylCenter` ← `figma:asset/519de0ccb698c64920d0a3f223e35a8f3111dd25.png`
  - `SagarProjects.tsx`:
    - `imgZenTrade` ← `figma:asset/52b02a43db4d0613ecf46e3dd610007591a2dbe4.png`
    - `imgMountainBrew` ← `figma:asset/431eb795336bfd99c8210ab1dd1ccd27d77a59ff.png`
    - `imgAirX` ← `figma:asset/1f205bbc9e941684def733c865e09cc52bf6876a.png`
    - `imgActivePulse` ← `figma:asset/a4cf8aee1656fa2ff54c13e29216281cc27a3d80.png`
  - `SagarExperience.tsx`:
    - `imgCartoonMan` ← `figma:asset/67194e1bcf056a5eff239b9c81607727e39a13de.png`
    - `imgLogo53` ← `figma:asset/c007528ca91c0694c1ee162934d636285bb083b4.png`
    - `imgLogo54` ← `figma:asset/27d9378fe27046308bcc49355d29b38694bf19a5.png`
    - `imgLogo55` ← `figma:asset/230f4304ac00955bf1fe4c8a6fdeea4e696eae7a.png`
  - `SagarLifeOutside.tsx`:
    - `imgFood1` ← `figma:asset/4875d2e7eace8935728c8128fe0300301e18efbf.png`
    - `imgFood2` ← `figma:asset/ad57675cce8614b44d61408bb1d546ead2f05e52.png`
    - `imgFood3` ← `figma:asset/1425c6c587a9f1a9a59917b6089716e183ea714f.png`
    - `imgFood4` ← `figma:asset/787a1a5c0e9adcb33359850870cf38663c54fc58.png`
    - `imgFood5` ← `figma:asset/04394adaeefdec28605b45cb1e77c2f76796c480.png`
    - `imgFood6` ← `figma:asset/9010ead2ba0dca5c33776b9cfc2add11c7f93a59.png`
    - `imgFood7` ← `figma:asset/9c2227835aaa01243b24b463034a2d710c91c77b.png`
  - `SagarAbout.tsx`:
    - `imgSagarPhoto` ← `figma:asset/67194e1bcf056a5eff239b9c81607727e39a13de.png`
    - `imgLinkedInCard` ← `figma:asset/0033c2d4b781252e9c7ee89e0c761ca306759329.png`

---

## 7. Deployment Config & Nested URL Behavior (`/work/zentrade`)

- **Vercel / Deployment Configuration:**
  - **No `vercel.json`** exists in the project root.
  - `vite.config.ts` uses default Vite build settings (`npm run build` → `vite build`, outputting static assets to `dist/` with a single `index.html`).
  - `next.config.ts` is an empty leftover config (`const nextConfig: NextConfig = {};`) from the original `Create Next App` commit and is not used by `package.json` scripts.
- **What happens when opening a nested URL like `/work/zentrade` directly:**
  - **It will return a `404` on Vercel** (and on `vite preview` / any static file host) because there is no `vercel.json` rewrite mapping `/(.*)` to `/index.html`, and no static file exists at `/work/zentrade`.
  - Additionally, **there is no router or `/work/zentrade` route implemented in the codebase** (`src/app/App.tsx` renders only the single-page portfolio sections, and the legacy `app/` folder only has `app/page.tsx`). Even if a `vercel.json` SPA rewrite were added (or when visited under `vite` dev server, which serves `index.html` for unknown paths), `/work/zentrade` would just render the root landing page rather than a ZenTrade detail page.
