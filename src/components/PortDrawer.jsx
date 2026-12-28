import React, { useState } from "react";
import {
  Box,
  Stack,
  Typography,
  IconButton,
  Drawer,
  ButtonBase,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import Nav from "./Nav";
import MobileDrawer from "./MobileDrawer";

function PortDrawer({ sections }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ========================================================
          MOBILE & TABLET TOP BAR (Visible on xs and sm screens)
      ========================================================= */}
      <Box
        component="header"
        sx={{
          display: { xs: "flex", md: "none" },
          alignItems: "center",
          justifyContent: "space-between",
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "68px",
          px: { xs: 2.5, sm: 4 },
          zIndex: 1200,
          background: "rgba(11, 15, 25, 0.8)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.5)",
          boxSizing: "border-box",
        }}
      >
        {/* Brand Logo */}
        <ButtonBase
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.2,
            borderRadius: "8px",
            p: 0.5,
          }}
        >
          <Box
            sx={{
              width: 9,
              height: 9,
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
        </ButtonBase>

        {/* Right Action: Availability Pulse + Menu Button */}
        <Stack direction="row" alignItems="center" spacing={1.5}>
          {/* Subtle Online Pulse */}
          <Box
            sx={{
              display: { xs: "none", sm: "flex" },
              alignItems: "center",
              gap: 1,
              px: 1.5,
              py: 0.6,
              borderRadius: "16px",
              background: "rgba(34, 197, 94, 0.1)",
              border: "1px solid rgba(34, 197, 94, 0.25)",
            }}
          >
            <Box
              sx={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                bgcolor: "#22c55e",
                boxShadow: "0 0 8px #22c55e",
              }}
            />
            <Typography sx={{ fontSize: "11px", fontWeight: 700, color: "#86efac" }}>
              Available
            </Typography>
          </Box>

          {/* Hamburger Menu Toggle */}
          <IconButton
            onClick={() => setOpen(true)}
            aria-label="Open Navigation Menu"
            sx={{
              color: "#ffffff",
              p: 1,
              borderRadius: "12px",
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              transition: "all 0.25s ease",
              "&:hover": {
                background: "rgba(0, 242, 254, 0.12)",
                borderColor: "rgba(0, 242, 254, 0.4)",
                color: "#00f2fe",
              },
            }}
          >
            <MenuIcon sx={{ fontSize: 24 }} />
          </IconButton>
        </Stack>
      </Box>

      {/* ========================================================
          SLIDE-OUT MOBILE DRAWER
      ========================================================= */}
      <Drawer
        anchor="left"
        open={open}
        onClose={() => setOpen(false)}
        ModalProps={{ keepMounted: true }}
        PaperProps={{
          sx: {
            background: "transparent",
            boxShadow: "none",
            border: "none",
          },
        }}
        sx={{
          display: { xs: "block", md: "none" },
          zIndex: 1300,
          "& .MuiBackdrop-root": {
            backdropFilter: "blur(10px)",
            backgroundColor: "rgba(5, 8, 17, 0.75)",
          },
        }}
      >
        <MobileDrawer open={open} setOpen={setOpen} />
      </Drawer>

      {/* ========================================================
          DESKTOP NAVIGATION (Rendered on md screens and above)
      ========================================================= */}
      <Box
        component="header"
        sx={{
          display: { xs: "none", md: "block" },
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 1200,
        }}
      >
        <Nav sections={sections} />
      </Box>
    </>
  );
}

export default PortDrawer;