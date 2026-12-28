import React, { useEffect, useRef, useState } from "react";
import { Box, Typography, Stack, Chip } from "@mui/material";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectSlide from "./ProjectSlide";

gsap.registerPlugin(ScrollTrigger);

const FILTERS = ["All", "Full Stack", "Frontend", "Utilities"];

function Projects() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Box
      ref={sectionRef}
      component="section"
      id="projects"
      sx={{
        position: "relative",
        py: { xs: 12, md: 18 },
        px: { xs: 3, sm: 6, md: 10, lg: 16 },
        overflow: "hidden",
      }}
    >
      {/* Background Soft Glow */}
      <Box
        sx={{
          position: "absolute",
          top: "20%",
          right: "-5%",
          width: "550px",
          height: "550px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0, 242, 254, 0.08) 0%, transparent 70%)",
          filter: "blur(80px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <Box sx={{ position: "relative", zIndex: 1, maxWidth: "1380px", mx: "auto" }}>
        {/* ========================================================
            HEADER SECTION
        ========================================================= */}
        <Box ref={headerRef} sx={{ textAlign: "center", mb: { xs: 6, md: 8 } }}>
          {/* Eyebrow */}
          <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1.5, mb: 2 }}>
            <Box sx={{ width: 24, height: 2, bgcolor: "#00f2fe", borderRadius: 1 }} />
            <Typography
              sx={{
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#00f2fe",
              }}
            >
              03. Selected Works
            </Typography>
            <Box sx={{ width: 24, height: 2, bgcolor: "#00f2fe", borderRadius: 1 }} />
          </Box>

          {/* Headline */}
          <Typography
            variant="h2"
            sx={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: { xs: "2.2rem", sm: "2.8rem", md: "3.5rem" },
              lineHeight: 1.15,
              color: "#ffffff",
              mb: 2.5,
              letterSpacing: "-0.02em",
            }}
          >
            Crafted Digital Experiences
          </Typography>

          {/* Subtitle */}
          <Typography
            sx={{
              fontSize: { xs: "15px", sm: "17px" },
              lineHeight: 1.7,
              color: "#cbd5e1",
              maxWidth: "700px",
              mx: "auto",
              fontWeight: 400,
              mb: 4,
            }}
          >
            From architecture to deployment, each project demonstrates problem-solving skills, resilient codebases, and refined UI craftsmanship.
          </Typography>

          {/* Interactive Filter Pills */}
          <Stack
            direction="row"
            justifyContent="center"
            flexWrap="wrap"
            gap={1.5}
            sx={{ mt: 2 }}
          >
            {FILTERS.map((cat) => (
              <Chip
                key={cat}
                label={cat}
                clickable
                onClick={() => setActiveFilter(cat)}
                sx={{
                  px: 1.8,
                  py: 2.2,
                  borderRadius: "20px",
                  fontSize: "13px",
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  color: activeFilter === cat ? "#050811" : "#cbd5e1",
                  background:
                    activeFilter === cat
                      ? "linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)"
                      : "rgba(255, 255, 255, 0.05)",
                  border:
                    activeFilter === cat
                      ? "1px solid #00f2fe"
                      : "1px solid rgba(255, 255, 255, 0.12)",
                  boxShadow:
                    activeFilter === cat
                      ? "0 4px 15px rgba(0, 242, 254, 0.35)"
                      : "none",
                  transition: "all 0.25s ease",
                  "&:hover": {
                    background:
                      activeFilter === cat
                        ? "linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)"
                        : "rgba(255, 255, 255, 0.1)",
                    borderColor: "rgba(0, 242, 254, 0.4)",
                  },
                }}
              />
            ))}
          </Stack>
        </Box>

        {/* ========================================================
            PROJECTS GRID / SLIDE
        ========================================================= */}
        <ProjectSlide activeFilter={activeFilter} />
      </Box>
    </Box>
  );
}

export default Projects;