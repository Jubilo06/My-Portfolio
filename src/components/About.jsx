import React, { useEffect, useRef } from "react";
import { Box, Stack, Typography, Grid, Button, IconButton, Tooltip } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import XIcon from "@mui/icons-material/X";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import DownloadIcon from "@mui/icons-material/Download";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import port from "../assets/port.png";

gsap.registerPlugin(ScrollTrigger);

function About() {
  const sectionRef = useRef(null);
  const imgFrameRef = useRef(null);
  const textContentRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left side: Image slide & reveal
      gsap.fromTo(
        imgFrameRef.current,
        { opacity: 0, x: -40, scale: 0.96 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      // Right side: Staggered text & info reveal
      gsap.fromTo(
        textContentRef.current.children,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );

      // Bottom cards reveal
      gsap.fromTo(
        statsRef.current.children,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 85%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const socialLinks = [
    { name: "GitHub", href: "https://github.com/Jubilo06", icon: <GitHubIcon fontSize="small" />, color: "#ffffff" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/temiloluwa-amusan-749b134b", icon: <LinkedInIcon fontSize="small" />, color: "#38bdf8" },
    { name: "X (Twitter)", href: "https://x.com/jubiloforever", icon: <XIcon fontSize="small" />, color: "#ffffff" },
    { name: "WhatsApp", href: "https://wa.me/2348133834904", icon: <WhatsAppIcon fontSize="small" />, color: "#25d366" },
    { name: "Instagram", href: "https://www.instagram.com/tml_bliss", icon: <InstagramIcon fontSize="small" />, color: "#f43f5e" },
    { name: "Facebook", href: "https://www.facebook.com/profile.php?id=100007386554971", icon: <FacebookIcon fontSize="small" />, color: "#60a5fa" },
  ];

  const highlights = [
    {
      number: "01",
      title: "Full-Stack Synergy",
      desc: "Seamless frontend reactivity wired to resilient, scalable Node.js/Express and MongoDB backends.",
    },
    {
      number: "02",
      title: "Clean Architecture",
      desc: "Maintainable, component-driven codebases built with enterprise design patterns and REST/GraphQL APIs.",
    },
    {
      number: "03",
      title: "Performance First",
      desc: "Optimized Core Web Vitals, accessible UI/UX, fast asset pipelines, and responsive design systems.",
    },
  ];

  return (
    <Box
      ref={sectionRef}
      component="section"
      id="about"
      sx={{
        position: "relative",
        py: { xs: 10, md: 16 },
        px: { xs: 3, sm: 6, md: 10, lg: 16 },
        overflow: "hidden",
      }}
    >
      {/* Background Soft Ambient Light (Prevents section from feeling pitch black) */}
      <Box
        sx={{
          position: "absolute",
          top: "20%",
          right: "-10%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(56, 189, 248, 0.08) 0%, transparent 70%)",
          filter: "blur(70px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "10%",
          left: "-10%",
          width: "450px",
          height: "450px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <Grid container spacing={{ xs: 6, lg: 10 }} alignItems="center" sx={{ position: "relative", zIndex: 1 }}>
        {/* ========================================================
            LEFT COLUMN: PROFILE FRAME WITH ENHANCED BACKLIGHT
        ========================================================= */}
        <Grid item xs={12} md={5} lg={4.5}>
          <Box
            ref={imgFrameRef}
            sx={{
              position: "relative",
              maxWidth: { xs: "330px", sm: "380px", md: "100%" },
              mx: "auto",
            }}
          >
            {/* Ambient Backlight */}
            <Box
              sx={{
                position: "absolute",
                top: "5%",
                left: "5%",
                width: "90%",
                height: "90%",
                background: "radial-gradient(circle, rgba(0, 242, 254, 0.3) 0%, rgba(99, 102, 241, 0.25) 50%, transparent 80%)",
                filter: "blur(35px)",
                zIndex: 0,
              }}
            />

            {/* Picture Card Container with Solid Surface Depth */}
            <Box
              sx={{
                position: "relative",
                zIndex: 1,
                borderRadius: "26px",
                p: 1.5,
                background: "linear-gradient(145deg, rgba(26, 34, 53, 0.85) 0%, rgba(15, 22, 36, 0.95) 100%)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                backdropFilter: "blur(16px)",
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.7)",
              }}
            >
              {/* Profile Image */}
              <Box
                component="img"
                src={port}
                alt="Amusan Temiloluwa"
                sx={{
                  width: "100%",
                  height: { xs: "360px", sm: "420px", md: "460px" },
                  objectFit: "cover",
                  objectPosition: "top",
                  borderRadius: "20px",
                  display: "block",
                  filter: "contrast(1.04) brightness(1.02)",
                }}
              />

              {/* Floating Engineering Badge */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: 24,
                  left: 24,
                  right: 24,
                  p: 2,
                  borderRadius: "16px",
                  background: "rgba(11, 16, 27, 0.92)",
                  border: "1px solid rgba(0, 242, 254, 0.25)",
                  backdropFilter: "blur(12px)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 25px rgba(0, 0, 0, 0.5)",
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      fontSize: "11px",
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      color: "#00f2fe",
                      textTransform: "uppercase",
                    }}
                  >
                    Specialization
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "15px",
                      fontWeight: 800,
                      color: "#ffffff",
                      fontFamily: "'Syne', sans-serif",
                    }}
                  >
                    Full Stack Engineer
                  </Typography>
                </Box>
                <Box
                  sx={{
                    width: 34,
                    height: 34,
                    borderRadius: "50%",
                    bgcolor: "rgba(0, 242, 254, 0.12)",
                    border: "1px solid rgba(0, 242, 254, 0.4)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#00f2fe",
                  }}
                >
                  <ArrowOutwardIcon sx={{ fontSize: 18 }} />
                </Box>
              </Box>
            </Box>

            {/* Social Links Dock */}
            <Stack
              direction="row"
              spacing={1}
              justifyContent="center"
              sx={{
                mt: 3,
                p: 1.2,
                borderRadius: "18px",
                background: "rgba(22, 30, 49, 0.75)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.4)",
              }}
            >
              {socialLinks.map((s) => (
                <Tooltip key={s.name} title={s.name} arrow>
                  <IconButton
                    component="a"
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      color: "#cbd5e1",
                      transition: "all 0.25s ease",
                      "&:hover": {
                        color: s.color,
                        background: "rgba(255, 255, 255, 0.1)",
                        transform: "translateY(-2px)",
                      },
                    }}
                  >
                    {s.icon}
                  </IconButton>
                </Tooltip>
              ))}
            </Stack>
          </Box>
        </Grid>

        {/* ========================================================
            RIGHT COLUMN: VALUE NARRATIVE & READABLE BIO
        ========================================================= */}
        <Grid item xs={12} md={7} lg={7.5}>
          <Box ref={textContentRef} sx={{ maxWidth: "680px" }}>
            {/* Section Eyebrow */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
              <Box sx={{ width: 28, height: 2, bgcolor: "#00f2fe", borderRadius: 1 }} />
              <Typography
                sx={{
                  fontSize: "13px",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#00f2fe",
                }}
              >
                01. About Me
              </Typography>
            </Box>

            {/* Big Headline */}
            <Typography
              variant="h2"
              sx={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: { xs: "2rem", sm: "2.6rem", md: "3.2rem" },
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                color: "#ffffff",
                mb: 3,
                textShadow: "0 2px 10px rgba(0,0,0,0.4)",
              }}
            >
              Engineering robust codebases with clean, intentional design.
            </Typography>

            {/* Primary Bio Text (High-contrast, crystal-clear readability) */}
            <Typography
              sx={{
                fontSize: { xs: "16px", sm: "17px", md: "18px" },
                lineHeight: 1.8,
                color: "#f1f5f9",
                fontWeight: 400,
                mb: 2.5,
              }}
            >
              Hello, I am <strong style={{ color: "#ffffff", fontWeight: 700 }}>Amusan Temiloluwa</strong>. I am a Full Stack Developer dedicated to translating complex business logic and creative vision into high-performing, reliable digital products.
            </Typography>

            {/* Secondary Paragraph (Elevated from dim slate to bright readable slate) */}
            <Typography
              sx={{
                fontSize: { xs: "15px", sm: "16px" },
                lineHeight: 1.85,
                color: "#cbd5e1",
                fontWeight: 400,
                mb: 4.5,
              }}
            >
              Whether developing modern reactive user interfaces, architecting RESTful services, or configuring persistent databases, my focus remains constant: writing clean, modular code, enforcing web standards, and building resilient systems that users love.
            </Typography>

            {/* Action CTAs */}
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2.5} sx={{ mb: 6 }}>
              <Button
                variant="contained"
                component="a"
                href="#contact"
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: "12px",
                  fontSize: "13px",
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  background: "linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)",
                  color: "#050811",
                  boxShadow: "0 10px 24px -4px rgba(0, 242, 254, 0.45)",
                  "&:hover": {
                    background: "linear-gradient(135deg, #38bdf8 0%, #00f2fe 100%)",
                    transform: "translateY(-2px)",
                    boxShadow: "0 14px 28px -4px rgba(0, 242, 254, 0.6)",
                  },
                }}
              >
                Start A Project
              </Button>

              <Button
                variant="outlined"
                component="a"
                href="/resume.pdf"
                target="_blank"
                startIcon={<DownloadIcon />}
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: "12px",
                  fontSize: "13px",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#ffffff",
                  borderColor: "rgba(255, 255, 255, 0.25)",
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  backdropFilter: "blur(8px)",
                  "&:hover": {
                    borderColor: "#38bdf8",
                    backgroundColor: "rgba(56, 189, 248, 0.1)",
                    color: "#38bdf8",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                Download CV
              </Button>
            </Stack>
          </Box>
        </Grid>
      </Grid>

      {/* ========================================================
          BOTTOM: 3 ARCHITECTURAL PILLARS (HIGH-CONTRAST BENTO)
      ========================================================= */}
      <Grid ref={statsRef} container spacing={3} sx={{ mt: { xs: 4, md: 6 } }}>
        {highlights.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.number}>
            <Box
              sx={{
                p: { xs: 3, sm: 3.5 },
                height: "100%",
                borderRadius: "20px",
                background: "linear-gradient(145deg, rgba(20, 28, 46, 0.75) 0%, rgba(13, 18, 30, 0.85) 100%)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                backdropFilter: "blur(12px)",
                boxShadow: "0 10px 30px -8px rgba(0, 0, 0, 0.4)",
                transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                "&:hover": {
                  background: "linear-gradient(145deg, rgba(26, 36, 58, 0.85) 0%, rgba(16, 23, 38, 0.95) 100%)",
                  borderColor: "rgba(0, 242, 254, 0.4)",
                  transform: "translateY(-4px)",
                  boxShadow: "0 15px 35px -8px rgba(0, 242, 254, 0.2)",
                },
              }}
            >
              <Typography
                sx={{
                  fontSize: "13px",
                  fontWeight: 800,
                  color: "#00f2fe",
                  fontFamily: "'Syne', sans-serif",
                  letterSpacing: "0.15em",
                  mb: 1.2,
                }}
              >
                {item.number}
              </Typography>
              <Typography
                sx={{
                  fontSize: "17px",
                  fontWeight: 700,
                  color: "#ffffff",
                  fontFamily: "'Syne', sans-serif",
                  mb: 1.2,
                }}
              >
                {item.title}
              </Typography>
              <Typography
                sx={{
                  fontSize: "14px",
                  lineHeight: 1.7,
                  color: "#cbd5e1",
                  fontWeight: 400,
                }}
              >
                {item.desc}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default About;