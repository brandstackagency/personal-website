import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./router";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";
import PageTransition from "./components/feature/PageTransition";


function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <BrowserRouter basename={__BASE_PATH__}>
        <PageTransition>
          <AppRoutes />
        </PageTransition>
      </BrowserRouter>
    </I18nextProvider>
  );
}

export default App;
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600;1,700;1,800;1,900&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    overflow-x: hidden;
    -webkit-text-size-adjust: 100%;
    scroll-behavior: smooth;
  }

  body {
    @apply bg-background text-foreground;
    overflow-x: hidden;
    width: 100%;
    max-width: 100vw;
  }

  * {
    box-sizing: border-box;
    min-width: 0;
  }

  /* Monochrome theme - all photography rendered in black & white */
  img {
    filter: grayscale(100%);
  }
}

@layer utilities {
  /* Clip Reveal Animation */
  @keyframes clip-reveal {
    from {
      clip-path: inset(0 100% 0 0);
    }
    to {
      clip-path: inset(0 0 0 0);
    }
  }

  .animate-clip-reveal {
    animation: clip-reveal 1.2s cubic-bezier(0.77, 0, 0.175, 1) forwards;
  }

  /* Fade In Animation */
  @keyframes fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .animate-fade-in {
    animation: fade-in 0.8s ease-out forwards;
  }

  /* Slide Up Animation */
  @keyframes slide-up {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .animate-slide-up {
    animation: slide-up 0.8s ease-out forwards;
  }

  /* Slide In Left */
  @keyframes slide-in-left {
    from {
      opacity: 0;
      transform: translateX(-50px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  .animate-slide-in-left {
    animation: slide-in-left 0.8s ease-out forwards;
  }

  /* Slide In Right */
  @keyframes slide-in-right {
    from {
      opacity: 0;
      transform: translateX(50px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  .animate-slide-in-right {
    animation: slide-in-right 0.8s ease-out forwards;
  }

  /* Animation Delays */
  .animate-delay-200 {
    animation-delay: 0.2s;
    animation-fill-mode: both;
  }

  .animate-delay-300 {
    animation-delay: 0.3s;
    animation-fill-mode: both;
  }

  .animate-delay-400 {
    animation-delay: 0.4s;
    animation-fill-mode: both;
  }

  .animate-delay-500 {
    animation-delay: 0.5s;
    animation-fill-mode: both;
  }

  .animate-delay-600 {
    animation-delay: 0.6s;
    animation-fill-mode: both;
  }

  /* Fluid font helpers */
  .text-fluid-xs   { font-size: clamp(0.7rem,  1.5vw, 0.875rem); }
  .text-fluid-sm   { font-size: clamp(0.8rem,  2vw,   1rem); }
  .text-fluid-base { font-size: clamp(0.875rem,2.5vw, 1.125rem); }
  .text-fluid-lg   { font-size: clamp(1rem,    3vw,   1.5rem); }
  .text-fluid-xl   { font-size: clamp(1.25rem, 4vw,   2rem); }
  .text-fluid-2xl  { font-size: clamp(1.5rem,  5vw,   3rem); }
  .text-fluid-3xl  { font-size: clamp(2rem,    6vw,   4.5rem); }
  .text-fluid-4xl  { font-size: clamp(2.5rem,  8vw,   6rem); }

  /* Page Transition (route changes) */
  @keyframes page-enter {
    from {
      opacity: 0;
      transform: translateY(14px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .page-transition {
    animation: page-enter 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  @media (prefers-reduced-motion: reduce) {
    .page-transition {
      animation: none;
    }
  }

  /* ── Editorial scroll reveal ── */
  .reveal {
    opacity: 0;
    transform: translateY(26px);
    transition-property: opacity, transform;
    transition-duration: 0.9s;
    transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
    will-change: opacity, transform;
  }

  .reveal-visible {
    opacity: 1;
    transform: translateY(0);
  }

  @media (prefers-reduced-motion: reduce) {
    .reveal {
      opacity: 1;
      transform: none;
      transition: none;
    }
  }

  /* Prevent horizontal scroll on sections */
  .section-safe {
    width: 100%;
    max-width: 100vw;
    overflow-x: hidden;
  }

  /* Hide scrollbar for horizontal scroll areas */
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }

  /* Opt-out helper for imagery that must stay in full colour.
     Any image inside a `.brand-color` container keeps its original colours. */
  .img-color,
  .brand-color img {
    filter: none;
  }

  /* ── Silver metal treatments ── */
  .text-silver-gradient {
    background-image: linear-gradient(180deg, #FDFDFE 0%, #DCE1E7 48%, #98A1AD 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    color: transparent;
  }

  .bg-silver-sheen {
    background-image: linear-gradient(135deg, #FDFDFE 0%, #E4E8ED 42%, #B4BDC8 100%);
  }

  .bg-silver-hairline {
    background-image: linear-gradient(90deg, transparent, #C7CDD6 50%, transparent);
  }

  /* Dark metallic gradient for headings on light surfaces */
  .text-ink-gradient {
    background-image: linear-gradient(180deg, #3A3F47 0%, #1B1E24 55%, #05060A 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    color: transparent;
  }

  /* ── Silver shimmer sweep (on load) ── */
  @keyframes silver-sweep {
    from { background-position: -140% 0, 0 0; }
    to   { background-position: 240% 0, 0 0; }
  }

  .text-shimmer {
    background-image:
      linear-gradient(100deg, transparent 34%, rgba(255, 255, 255, 0.9) 47%, #ffffff 50%, rgba(255, 255, 255, 0.9) 53%, transparent 66%),
      linear-gradient(180deg, #FDFDFE 0%, #DCE1E7 48%, #98A1AD 100%);
    background-size: 220% 100%, 100% 100%;
    background-position: 240% 0, 0 0;
    background-repeat: no-repeat;
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    color: transparent;
    animation: silver-sweep 2.6s cubic-bezier(0.33, 1, 0.68, 1) 0.2s 1 both;
  }

  @media (prefers-reduced-motion: reduce) {
    .text-shimmer {
      animation: none;
    }
  }
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 10px;
}

::-webkit-scrollbar-track {
  background: #0A0A0A;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, #C7CDD6, #6E7783);
  border-radius: 6px;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(180deg, #DFE3E9, #8B94A0);
}
import { StrictMode } from 'react'
import './i18n'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
