import React, { useContext } from "react";
import {
  Box,
  Stack,
  Typography,
  IconButton,
  ButtonBase,
  Divider,
} from "@mui/material";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import CodeIcon from "@mui/icons-material/Code";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import CloseIcon from "@mui/icons-material/Close";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import XIcon from "@mui/icons-material/X";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { Usercontext } from "./UserProvider";

function MobileDrawer({ open, setOpen }) {
  const userCtx = useContext(Usercontext);
  const activesection = userCtx?.activesection || "home";
  const setActivesection = userCtx?.setActivesection || (() => {});

  const navItems = [
    { id: "home", label: "Home", icon: <HomeOutlinedIcon /> },
    { id: "about", label: "About Me", icon: <PersonOutlineIcon /> },
    { id: "skills", label: "Skills", icon: <CodeIcon /> },
    { id: "projects", label: "Projects", icon: <FolderOutlinedIcon /> },
    { id: "contact", label: "Contact", icon: <MailOutlineIcon /> },
  ];

  const socialLinks = [
    { href: "https://github.com/Jubilo06", icon: <GitHubIcon sx={{ fontSize: 18 }} /> },
    { href: "https://www.linkedin.com/in/temiloluwa-amusan-749b134b", icon: <LinkedInIcon sx={{ fontSize: 18 }} /> },
    { href: "https://x.com/jubiloforever", icon: <XIcon sx={{ fontSize: 18 }} /> },
    { href: "https://wa.me/2348133834904", icon: <WhatsAppIcon sx={{ fontSize: 18 }} /> },
  ];

  const handleNavClick = (sectionId) => {
    setActivesection(sectionId);
    if (setOpen) setOpen(false);

    // Smooth scroll to target element
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 250);
  };

  return (
    <Box
      sx={{
        width: { xs: "290px", sm: "340px" },
        height: "100%",
        minHeight: "100vh",
        background: "linear-gradient(180deg, #0e1424 0%, #080b13 100%)",
        borderRight: "1px solid rgba(255, 255, 255, 0.1)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        p: 3,
        boxSizing: "border-box",
      }}
    >
      {/* ========================================================
          TOP: LOGO & CLOSE BUTTON
      ========================================================= */}
      <Box>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 4, pt: 1 }}>
          {/* Brand Logo */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
              sx={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                bgcolor: "#00f2fe",
                boxShadow: "0 0 10px #00f2fe",
              }}
            />
            <Typography
              sx={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: "20px",
                letterSpacing: "-0.02em",
                color: "#ffffff",
                textTransform: "uppercase",
              }}
            >
              Jubilo<span style={{ color: "#00f2fe" }}>.</span>
            </Typography>
          </Box>

          {/* Close Action */}
          {setOpen && (
            <IconButton
              onClick={() => setOpen(false)}
              sx={{
                color: "#94a3b8",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "12px",
                p: 0.8,
                "&:hover": {
                  color: "#ffffff",
                  background: "rgba(255, 255, 255, 0.08)",
                  borderColor: "rgba(255, 255, 255, 0.2)",
                },
              }}
            >
              <CloseIcon sx={{ fontSize: 20 }} />
            </IconButton>
          )}
        </Stack>

        <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.08)", mb: 3 }} />

        {/* ========================================================
            NAVIGATION ITEMS
        ========================================================= */}
        <Stack spacing={1.2}>
          {navItems.map((item) => {
            const isActive = activesection === item.id;
            return (
              <ButtonBase
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                sx={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  p: 1.6,
                  borderRadius: "14px",
                  background: isActive
                    ? "linear-gradient(135deg, rgba(0, 242, 254, 0.15) 0%, rgba(79, 172, 254, 0.08) 100%)"
                    : "transparent",
                  border: isActive
                    ? "1px solid rgba(0, 242, 254, 0.35)"
                    : "1px solid transparent",
                  transition: "all 0.25s ease",
                  textAlign: "left",
                  "&:hover": {
                    background: "rgba(255, 255, 255, 0.05)",
                    borderColor: "rgba(255, 255, 255, 0.12)",
                  },
                }}
              >
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Box
                    sx={{
                      color: isActive ? "#00f2fe" : "#94a3b8",
                      display: "flex",
                      alignItems: "center",
                      transition: "color 0.2s ease",
                    }}
                  >
                    {item.icon}
                  </Box>
                  <Typography
                    sx={{
                      fontSize: "15px",
                      fontWeight: isActive ? 700 : 500,
                      color: isActive ? "#ffffff" : "#cbd5e1",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                    }}
                  >
                    {item.label}
                  </Typography>
                </Stack>

                <ArrowForwardIosIcon
                  sx={{
                    fontSize: 12,
                    color: isActive ? "#00f2fe" : "#475569",
                    transform: isActive ? "translateX(2px)" : "none",
                    transition: "all 0.2s ease",
                  }}
                />
              </ButtonBase>
            );
          })}
        </Stack>
      </Box>

      {/* ========================================================
          BOTTOM: STATUS BADGE & SOCIAL ROW
      ========================================================= */}
      <Box sx={{ pt: 3 }}>
        {/* Availability Badge */}
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 1.2,
            px: 1.8,
            py: 0.8,
            borderRadius: "20px",
            background: "rgba(0, 242, 254, 0.08)",
            border: "1px solid rgba(0, 242, 254, 0.2)",
            mb: 2.5,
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
          <Typography sx={{ fontSize: "12px", fontWeight: 600, color: "#cbd5e1" }}>
            Available for Hire
          </Typography>
        </Box>

        <Typography sx={{ fontSize: "11px", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, mb: 1.5 }}>
          Connect
        </Typography>

        {/* Social Icons Dock */}
        <Stack direction="row" spacing={1}>
          {socialLinks.map((s, idx) => (
            <IconButton
              key={idx}
              component="a"
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                color: "#94a3b8",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "10px",
                p: 1,
                transition: "all 0.2s ease",
                "&:hover": {
                  color: "#00f2fe",
                  background: "rgba(0, 242, 254, 0.1)",
                  borderColor: "rgba(0, 242, 254, 0.3)",
                  transform: "translateY(-2px)",
                },
              }}
            >
              {s.icon}
            </IconButton>
          ))}
        </Stack>
      </Box>
    </Box>
  );
}

export default MobileDrawer;