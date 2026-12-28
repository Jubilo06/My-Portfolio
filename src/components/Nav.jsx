import React, { useContext, useEffect, useRef } from "react";
import { Box, ButtonBase, Stack, Typography } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import gsap from "gsap";
import { Usercontext } from "./UserProvider";

const HEADER_OFFSET = 88;

const ID_ALIASES = {
  skill: "skills",
  project: "projects",
  contactme: "contact",
};

const DEFAULT_SECTIONS = [
  { id: "home", title: "Home" },
  { id: "about", title: "About Me" },
  { id: "skills", title: "Skills" },
  { id: "projects", title: "Projects" },
  { id: "contact", title: "Contact" },
];

function Nav({ sections, sx: externalSx, ...restProps }) {
  const navRef = useRef(null);
  const userCtx = useContext(Usercontext);

  const activesection = userCtx?.activesection || "home";
  const setActivesection = userCtx?.setActivesection || (() => {});

  const normalizeId = (id) => ID_ALIASES[id] || id || "home";

  const inputSections =
    Array.isArray(sections) && sections.length > 0 ? sections : DEFAULT_SECTIONS;

  const normalizedSections = inputSections.map((section) => ({
    ...section,
    id: normalizeId(section.id),
  }));

  const active = normalizeId(activesection);

  // Contact is rendered as the primary CTA, so remove it from the normal link list.
  const navLinks = normalizedSections.filter((section) => section.id !== "contact");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { y: -24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
        }
      );
    }, navRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (rawId) => {
    const id = normalizeId(rawId);
    setActivesection(id);

    const element = document.getElementById(id);
    if (!element) return;

    const lenis = window.__lenis || window.lenis;

    if (lenis && typeof lenis.scrollTo === "function") {
      lenis.scrollTo(element, {
        offset: -HEADER_OFFSET,
      });
    } else {
      const top =
        element.getBoundingClientRect().top + window.pageYOffset - HEADER_OFFSET;

      window.scrollTo({
        top,
        behavior: "smooth",
      });
    }
  };

  const baseSx = {
    display: { xs: "none", md: "block" },
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    zIndex: 1200,
    background: "rgba(11, 15, 25, 0.82)",
    backdropFilter: "blur(18px)",
    WebkitBackdropFilter: "blur(18px)",
    borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
    boxShadow: "0 12px 35px -12px rgba(0, 0, 0, 0.65)",
    boxSizing: "border-box",
  };

  const mergedSx = [
    baseSx,
    ...(Array.isArray(externalSx)
      ? externalSx
      : externalSx
      ? [externalSx]
      : []),
  ];

  return (
    <Box ref={navRef} component="header" sx={mergedSx} {...restProps}>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{
          width: "100%",
          maxWidth: "1440px",
          height: "82px",
          mx: "auto",
          px: { md: 4, lg: 8 },
        }}
      >
        {/* ========================================================
            BRAND LOGO
        ========================================================= */}
        <ButtonBase
          onClick={() => scrollToSection("home")}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.2,
            borderRadius: "10px",
            p: 0.5,
          }}
        >
          <Box
            sx={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              bgcolor: "#00f2fe",
              boxShadow: "0 0 12px #00f2fe",
            }}
          />
          <Typography
            sx={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "22px",
              letterSpacing: "-0.02em",
              color: "#ffffff",
              textTransform: "uppercase",
            }}
          >
            Jubilo<span style={{ color: "#00f2fe" }}>.</span>
          </Typography>
        </ButtonBase>

        {/* ========================================================
            NAV LINKS + STATUS + CTA
        ========================================================= */}
        <Stack direction="row" alignItems="center" spacing={{ md: 0.5, lg: 1.5 }}>
          {navLinks.map((section) => {
            const isActive = active === section.id;

            return (
              <ButtonBase
                key={section.id}
                disableRipple
                onClick={() => scrollToSection(section.id)}
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "10px",
                  px: { md: 1.8, lg: 2.2 },
                  py: 1.1,
                  color: isActive ? "#00f2fe" : "#cbd5e1",
                  backgroundColor: isActive
                    ? "rgba(0, 242, 254, 0.08)"
                    : "transparent",
                  border: isActive
                    ? "1px solid rgba(0, 242, 254, 0.22)"
                    : "1px solid transparent",
                  transition: "all 0.25s ease",
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    bottom: 4,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: isActive ? "55%" : "0%",
                    height: 2,
                    borderRadius: 2,
                    background: "linear-gradient(90deg, #00f2fe, #4facfe)",
                    transition: "width 0.3s ease",
                  },
                  "&:hover": {
                    color: isActive ? "#00f2fe" : "#ffffff",
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    "&::after": {
                      width: "55%",
                    },
                  },
                }}
              >
                <Typography
                  component="span"
                  sx={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: "14px",
                    fontWeight: isActive ? 700 : 500,
                    letterSpacing: "0.01em",
                    textTransform: "none",
                  }}
                >
                  {section.title}
                </Typography>
              </ButtonBase>
            );
          })}

          {/* Availability Pulse — only on large screens */}
          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
            sx={{
              display: { md: "none", lg: "flex" },
              ml: 1.5,
              px: 1.6,
              py: 0.75,
              borderRadius: "20px",
              background: "rgba(34, 197, 94, 0.08)",
              border: "1px solid rgba(34, 197, 94, 0.22)",
            }}
          >
            <Box
              sx={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                bgcolor: "#22c55e",
                boxShadow: "0 0 8px #22c55e",
              }}
            />
            <Typography
              sx={{
                fontSize: "11px",
                fontWeight: 700,
                color: "#86efac",
                letterSpacing: "0.03em",
              }}
            >
              Available for Work
            </Typography>
          </Stack>

          {/* High-Converting Contact CTA */}
          <ButtonBase
            onClick={() => scrollToSection("contact")}
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              ml: { md: 1, lg: 0.5 },
              px: 2.6,
              py: 1.2,
              borderRadius: "12px",
              background:
                active === "contact"
                  ? "linear-gradient(135deg, #38bdf8 0%, #00f2fe 100%)"
                  : "linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)",
              color: "#050811",
              boxShadow: "0 8px 22px -4px rgba(0, 242, 254, 0.4)",
              transition: "all 0.25s ease",
              "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: "0 12px 28px -4px rgba(0, 242, 254, 0.6)",
              },
            }}
          >
            <Typography
              component="span"
              sx={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "13px",
                fontWeight: 800,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
              }}
            >
              Let’s Talk
            </Typography>
            <ArrowOutwardIcon sx={{ fontSize: 16 }} />
          </ButtonBase>
        </Stack>
      </Stack>
    </Box>
  );
}

export default Nav;