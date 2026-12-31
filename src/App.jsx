import React, { useEffect, useState } from "react";
import { Stack, CssBaseline } from "@mui/material";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PortDrawer from "./components/PortDrawer";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import FormTesting from "./components/FormTesting";
import UseSectionObserver from "./components/UseSectionObserver";
import { UserProvider } from "./components/UserProvider";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const sections = [
    { id: "home", title: "Home" },
    { id: "about", title: "About" },
    { id: "skill", title: "Skills" },
    { id: "project", title: "Projects" },
    { id: "contact", title: "Contact" },
  ];

  const [activesection, setActivesection] = useState("home");

  // --- INITIALIZE LENIS SMOOTH SCROLL + GSAP SYNC ---
  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tickerCallback = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(tickerCallback);
    };
  }, []);

  const handleSectionInView = (sectionId) => {
    setActivesection(sectionId);
  };

  const contextValue = {
    activesection,
    setActivesection,
  };

  return (
    <UserProvider value={contextValue}>
      <CssBaseline />
      
      {/* Background Ambience Elements */}
      <div className="ambient-bg" />
      <div className="grid-overlay" />

      {/* Navigation Drawer */}
      <PortDrawer sections={sections} activesection={activesection} />

      <Stack 
        width="100%" 
        direction="column" 
        component="main" 
        sx={{ position: "relative", zIndex: 1 }}
      >
        <UseSectionObserver id="home" isFirstSection={true} onInView={handleSectionInView}>
          <Home sections={sections} activesection={activesection} />
        </UseSectionObserver>

        <UseSectionObserver id="about" onInView={handleSectionInView}>
          <About />
        </UseSectionObserver>

        <UseSectionObserver id="skill" onInView={handleSectionInView}>
          <Skills />
        </UseSectionObserver>

        <UseSectionObserver id="project" onInView={handleSectionInView}>
          <Projects />
        </UseSectionObserver>

        <UseSectionObserver id="contact" isLastSection={true} onInView={handleSectionInView}>
          <FormTesting />
        </UseSectionObserver>
      </Stack>
    </UserProvider>
  );
}

export default App;