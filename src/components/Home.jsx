import React, { useEffect, useRef } from "react";
import { Stack, Typography, Box, Button, Chip } from "@mui/material";
import gsap from "gsap";

function Home() {
  const heroRef = useRef(null);
  const badgeRef = useRef(null);
  const titleLine1Ref = useRef(null);
  const titleLine2Ref = useRef(null);
  const titleLine3Ref = useRef(null);
  const bioRef = useRef(null);
  const ctaRef = useRef(null);
  const techStackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        badgeRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.2 }
      )
        .fromTo(
          [titleLine1Ref.current, titleLine2Ref.current, titleLine3Ref.current],
          { y: "110%", opacity: 0 },
          { y: "0%", opacity: 1, duration: 1.1, stagger: 0.15 },
          "-=0.4"
        )
        .fromTo(
          bioRef.current,
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.9 },
          "-=0.5"
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          techStackRef.current.children,
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 0.5, stagger: 0.08, ease: "back.out(1.7)" },
          "-=0.4"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const coreStack = [
    "React",
    "Node.js",
    "Next.js",
    "MongoDB",
    "TypeScript",
    "Express",
    "Tailwind/MUI",
    "REST & GraphQL"
  ];

  return (
    <Box
      ref={heroRef}
      component="section"
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        px: { xs: 3, sm: 6, md: 10, lg: 16 },
        py: { xs: 12, md: 8 },
        position: "relative",
      }}
    >
      {/* 1. STATUS BADGE */}
      <Box ref={badgeRef} sx={{ mb: 3,pt:{xs:"initial", sm:"initial", md:"60px"} }}>
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 1.5,
            px: 2,
            py: 0.8,
            borderRadius: "9999px",
            backgroundColor: "rgba(255, 255, 255, 0.04)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(12px)",
          }}
        >
          {/* Animated Pulse Dot */}
          <Box sx={{ position: "relative", width: 8, height: 8 }}>
            <Box
              sx={{
                position: "absolute",
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                bgcolor: "#10b981",
                animation: "pulse 2s infinite",
                "@keyframes pulse": {
                  "0%": { transform: "scale(1)", opacity: 1 },
                  "70%": { transform: "scale(2.5)", opacity: 0 },
                  "100%": { transform: "scale(1)", opacity: 0 },
                },
              }}
            />
            <Box
              sx={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                bgcolor: "#10b981",
              }}
            />
          </Box>
          <Typography
            sx={{
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#cbd5e1",
            }}
          >
            Available for Freelance & Full-time Roles
          </Typography>
        </Box>
      </Box>

      {/* 2. CINEMATIC HEADLINES (Clipped for GSAP slide-up) */}
      <Box sx={{ overflow: "hidden", mb: 0.5 }}>
        <Typography
          ref={titleLine1Ref}
          variant="h1"
          sx={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: { xs: "2.4rem", sm: "4rem", md: "5.5rem", lg: "6.5rem" },
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            color: "#ffffff",
          }}
        >
          Building Digital
        </Typography>
      </Box>

      <Box sx={{ overflow: "hidden", mb: 0.5 }}>
        <Typography
          ref={titleLine2Ref}
          variant="h1"
          sx={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: { xs: "2.4rem", sm: "4rem", md: "5.5rem", lg: "6.5rem" },
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            background: "linear-gradient(135deg, #ffffff 40%, #94a3b8 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Experiences That
        </Typography>
      </Box>

      <Box sx={{ overflow: "hidden", mb: 3 }}>
        <Typography
          ref={titleLine3Ref}
          variant="h1"
          sx={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: { xs: "2.4rem", sm: "4rem", md: "5.5rem", lg: "6.5rem" },
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            background: "linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Engage & Scale.
        </Typography>
      </Box>

      {/* 3. VALUE PROPOSITION BIO */}
      <Box ref={bioRef} sx={{ maxWidth: "680px", mb: 5 }}>
        <Typography
          sx={{
            fontSize: { xs: "15px", sm: "17px", md: "19px" },
            lineHeight: 1.7,
            color: "#94a3b8",
            fontWeight: 400,
          }}
        >
          I am <strong style={{ color: "#f8fafc" }}>Temiloluwa</strong>, a Full Stack Developer specializing in high-performance web architectures, reactive client applications, and accessible, responsive user interfaces.
        </Typography>
      </Box>

      {/* 4. ACTION CALL TO ACTIONS */}
      <Stack
        ref={ctaRef}
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ mb: 7 }}
      >
        <Button
          variant="contained"
          onClick={() => scrollToSection("project")}
          sx={{
            px: 4,
            py: 1.8,
            borderRadius: "14px",
            fontSize: "13px",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            background: "linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)",
            color: "#05070c",
            boxShadow: "0 10px 25px -5px rgba(0, 242, 254, 0.4)",
            transition: "all 0.3s ease",
            "&:hover": {
              transform: "translateY(-2px)",
              boxShadow: "0 15px 30px -5px rgba(0, 242, 254, 0.6)",
              background: "linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)",
            },
          }}
        >
          Explore Projects
        </Button>

        <Button
          variant="outlined"
          onClick={() => scrollToSection("contact")}
          sx={{
            px: 4,
            py: 1.8,
            borderRadius: "14px",
            fontSize: "13px",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#f8fafc",
            borderColor: "rgba(255, 255, 255, 0.2)",
            backdropFilter: "blur(10px)",
            transition: "all 0.3s ease",
            "&:hover": {
              borderColor: "#ffffff",
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              transform: "translateY(-2px)",
            },
          }}
        >
          Let's Talk
        </Button>
      </Stack>

      {/* 5. QUICK TECH CHIPS */}
      <Box sx={{ borderTop: "1px solid rgba(255, 255, 255, 0.08)", pt: 4 }}>
        <Typography
          sx={{
            fontSize: "11px",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            color: "#64748b",
            mb: 2,
          }}
        >
          Core Technologies & Workflow
        </Typography>

        <Stack
          ref={techStackRef}
          direction="row"
          flexWrap="wrap"
          gap={1.2}
        >
          {coreStack.map((tech) => (
            <Chip
              key={tech}
              label={tech}
              sx={{
                bgcolor: "rgba(255, 255, 255, 0.03)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                color: "#cbd5e1",
                fontSize: "12px",
                fontWeight: 600,
                borderRadius: "8px",
                transition: "all 0.2s ease",
                "&:hover": {
                  borderColor: "rgba(0, 242, 254, 0.5)",
                  color: "#00f2fe",
                  transform: "translateY(-1px)",
                },
              }}
            />
          ))}
        </Stack>
      </Box>
    </Box>
  );
}

export default Home;