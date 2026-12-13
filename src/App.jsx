import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Marquee from "./components/Marquee";

const VoiceModule = lazy(() => import("./components/VoiceModule"));

const Services = lazy(() => import("./components/Services"));
const Projects = lazy(() => import("./components/Projects"));
const Experience = lazy(() => import("./components/Experience"));
const Certificates = lazy(() => import("./components/Certificates"));
const BuilderBatches = lazy(() => import("./components/BuilderBatches"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

function SectionFallback({ id }) {
  return <section id={id} aria-hidden="true" className="mt-28 min-h-[20rem]" />;
}

export default function App() {
  const [loading, setLoading] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const finishLoading = useCallback(() => setLoading(false), []);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
  }, [loading]);

  return (
    <>
      <CustomCursor />
      <AnimatePresence>
        {loading && <Preloader key="preloader" onDone={finishLoading} />}
      </AnimatePresence>
      <Navbar ready={!loading} />
      <main>
        <Hero ready={!loading} />
        <Intro />
        <Marquee />
        <Suspense fallback={<SectionFallback id="services" />}>
          <Services />
        </Suspense>
        <Suspense fallback={<SectionFallback id="projects" />}>
          <Projects />
        </Suspense>
        <Suspense fallback={<SectionFallback id="experience" />}>
          <Experience />
        </Suspense>
        <Suspense fallback={<SectionFallback id="certificates" />}>
          <Certificates />
        </Suspense>
        <Suspense fallback={<SectionFallback id="builder-batches" />}>
          <BuilderBatches />
        </Suspense>
        <Suspense fallback={<SectionFallback id="contact" />}>
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      <Suspense fallback={null}>
        <VoiceModule ready={!loading} />
      </Suspense>
    </>
  );
}
