import React, { useEffect, useRef } from "react";
import {
  Box,
  Stack,
  Typography,
  Grid,
  TextField,
  Button,
  CircularProgress,
  Alert,
} from "@mui/material";
import { useForm, ValidationError } from "@formspree/react";
import PhoneIcon from "@mui/icons-material/Phone";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import SendIcon from "@mui/icons-material/Send";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function FormTesting() {
  const [state, handleSubmit] = useForm("xkgrorpk");
  const sectionRef = useRef(null);
  const leftInfoRef = useRef(null);
  const rightFormRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left info column animation
      gsap.fromTo(
        leftInfoRef.current ? leftInfoRef.current.children : [],
        { opacity: 0, x: -35 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      // Right form container animation
      gsap.fromTo(
        rightFormRef.current,
        { opacity: 0, x: 35, scale: 0.97 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const contactChannels = [
    {
      title: "Direct Call",
      value: "+234 813 383 4904",
      href: "tel:+2348133834904",
      icon: <PhoneIcon sx={{ color: "#00f2fe", fontSize: 24 }} />,
      glowColor: "rgba(0, 242, 254, 0.2)",
    },
    {
      title: "Email Address",
      value: "amusantemiloluwa06@gmail.com",
      href: "mailto:amusantemiloluwa06@gmail.com",
      icon: <MailOutlineIcon sx={{ color: "#38bdf8", fontSize: 24 }} />,
      glowColor: "rgba(56, 189, 248, 0.2)",
    },
    {
      title: "Current Location",
      value: "Nigeria (Available for Remote Worldwide)",
      href: null,
      icon: <LocationOnIcon sx={{ color: "#818cf8", fontSize: 24 }} />,
      glowColor: "rgba(129, 140, 248, 0.2)",
    },
  ];

  return (
    <Box
      ref={sectionRef}
      component="section"
      id="contact"
      sx={{
        position: "relative",
        py: { xs: 12, md: 18 },
        px: { xs: 3, sm: 6, md: 10, lg: 16 },
        overflow: "hidden",
      }}
    >
      {/* Background Soft Ambient Light */}
      <Box
        sx={{
          position: "absolute",
          top: "40%",
          left: "5%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0, 242, 254, 0.08) 0%, transparent 70%)",
          filter: "blur(80px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "10%",
          right: "5%",
          width: "450px",
          height: "450px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%)",
          filter: "blur(80px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <Box sx={{ position: "relative", zIndex: 1, maxWidth: "1280px", mx: "auto" }}>
        <Grid container spacing={{ xs: 6, lg: 8 }} alignItems="flex-start">
          {/* ========================================================
              LEFT COLUMN: CONTACT INFO & CONVERSATION HOOK
          ========================================================= */}
          <Grid item xs={12} lg={5}>
            <Box ref={leftInfoRef}>
              {/* Section Eyebrow */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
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
                  04. Contact & Inquiries
                </Typography>
              </Box>

              {/* Headline */}
              <Typography
                variant="h2"
                sx={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontSize: { xs: "2.2rem", sm: "2.8rem", md: "3.4rem" },
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                  color: "#ffffff",
                  mb: 2.5,
                }}
              >
                Let’s build something extraordinary.
              </Typography>

              {/* Body copy */}
              <Typography
                sx={{
                  fontSize: { xs: "15px", sm: "16px" },
                  lineHeight: 1.8,
                  color: "#cbd5e1",
                  mb: 5,
                  fontWeight: 400,
                }}
              >
                Have an ambitious idea, need an experienced Full Stack engineer, or simply want to connect? Send me a message and I’ll get back to you promptly.
              </Typography>

              {/* Direct Reach Channels */}
              <Stack spacing={2.5}>
                {contactChannels.map((item) => (
                  <Box
                    key={item.title}
                    component={item.href ? "a" : "div"}
                    href={item.href || undefined}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      p: 2.5,
                      borderRadius: "18px",
                      background: "linear-gradient(145deg, rgba(20, 28, 46, 0.75) 0%, rgba(13, 18, 30, 0.85) 100%)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      textDecoration: "none",
                      backdropFilter: "blur(12px)",
                      transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                      ...(item.href && {
                        cursor: "pointer",
                        "&:hover": {
                          transform: "translateY(-3px)",
                          borderColor: "rgba(0, 242, 254, 0.4)",
                          boxShadow: `0 10px 25px -5px ${item.glowColor}`,
                          "& .arrow-icon": {
                            transform: "translate(3px, -3px)",
                            color: "#00f2fe",
                          },
                        },
                      }),
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2.2 }}>
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: "14px",
                          bgcolor: "rgba(255, 255, 255, 0.05)",
                          border: "1px solid rgba(255, 255, 255, 0.1)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {item.icon}
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: "12px", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                          {item.title}
                        </Typography>
                        <Typography sx={{ fontSize: "15px", fontWeight: 600, color: "#ffffff", mt: 0.2 }}>
                          {item.value}
                        </Typography>
                      </Box>
                    </Box>

                    {item.href && (
                      <ArrowOutwardIcon
                        className="arrow-icon"
                        sx={{ fontSize: 18, color: "#94a3b8", transition: "all 0.25s ease" }}
                      />
                    )}
                  </Box>
                ))}
              </Stack>
            </Box>
          </Grid>

          {/* ========================================================
              RIGHT COLUMN: MODERN GLASSMORPHIC FORM
          ========================================================= */}
          <Grid item xs={12} lg={7}>
            <Box
              ref={rightFormRef}
              sx={{
                p: { xs: 3.5, sm: 5 },
                borderRadius: "28px",
                background: "linear-gradient(145deg, rgba(20, 28, 46, 0.85) 0%, rgba(13, 18, 30, 0.95) 100%)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                backdropFilter: "blur(16px)",
                boxShadow: "0 20px 50px -15px rgba(0, 0, 0, 0.7)",
              }}
            >
              {state.succeeded ? (
                /* Sleek Animated Success State */
                <Box sx={{ py: 6, px: 2, textAlign: "center" }}>
                  <Box
                    sx={{
                      width: 72,
                      height: 72,
                      borderRadius: "50%",
                      bgcolor: "rgba(0, 242, 254, 0.12)",
                      border: "2px solid #00f2fe",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mx: "auto",
                      mb: 3,
                    }}
                  >
                    <CheckCircleOutlineIcon sx={{ fontSize: 40, color: "#00f2fe" }} />
                  </Box>

                  <Typography
                    variant="h4"
                    sx={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 800,
                      color: "#ffffff",
                      mb: 1.5,
                      fontSize: { xs: "24px", sm: "28px" },
                    }}
                  >
                    Message Dispatched!
                  </Typography>

                  <Typography sx={{ color: "#cbd5e1", fontSize: "15px", maxWidth: "440px", mx: "auto", mb: 4, lineHeight: 1.7 }}>
                    Thank you for reaching out. Your message has safely landed in my inbox, and I will get back to you within 24 hours.
                  </Typography>

                  <Button
                    variant="outlined"
                    onClick={() => window.location.reload()}
                    sx={{
                      px: 3.5,
                      py: 1.2,
                      borderRadius: "12px",
                      color: "#00f2fe",
                      borderColor: "rgba(0, 242, 254, 0.4)",
                      fontSize: "13px",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      "&:hover": {
                        borderColor: "#00f2fe",
                        bgcolor: "rgba(0, 242, 254, 0.08)",
                      },
                    }}
                  >
                    Send Another Message
                  </Button>
                </Box>
              ) : (
                /* Contact Form */
                <form onSubmit={handleSubmit}>
                  <Stack spacing={3.5}>
                    <Box>
                      <Typography
                        variant="h5"
                        sx={{
                          fontFamily: "'Syne', sans-serif",
                          fontWeight: 700,
                          color: "#ffffff",
                          fontSize: "22px",
                          mb: 0.8,
                        }}
                      >
                        Send a Direct Message
                      </Typography>
                      <Typography sx={{ color: "#94a3b8", fontSize: "14px" }}>
                        Fill out the details below and I’ll respond as soon as possible.
                      </Typography>
                    </Box>

                    {state.errors && state.errors.length > 0 && (
                      <Alert severity="error" sx={{ bgcolor: "rgba(239, 68, 68, 0.1)", color: "#fca5a5" }}>
                        Please check the form fields and try again.
                      </Alert>
                    )}

                    {/* Sender Name */}
                    <Box>
                      <TextField
                        fullWidth
                        id="name"
                        name="name"
                        label="Your Name / Company"
                        variant="outlined"
                        required
                        InputLabelProps={{ sx: { color: "#94a3b8" } }}
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            color: "#ffffff",
                            backgroundColor: "rgba(255, 255, 255, 0.03)",
                            borderRadius: "14px",
                            "& fieldset": { borderColor: "rgba(255, 255, 255, 0.12)" },
                            "&:hover fieldset": { borderColor: "rgba(255, 255, 255, 0.25)" },
                            "&.Mui-focused fieldset": { borderColor: "#00f2fe" },
                          },
                        }}
                      />
                      <ValidationError prefix="Name" field="name" errors={state.errors} />
                    </Box>

                    {/* Sender Email */}
                    <Box>
                      <TextField
                        fullWidth
                        id="email"
                        type="email"
                        name="email"
                        label="Email Address"
                        variant="outlined"
                        required
                        InputLabelProps={{ sx: { color: "#94a3b8" } }}
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            color: "#ffffff",
                            backgroundColor: "rgba(255, 255, 255, 0.03)",
                            borderRadius: "14px",
                            "& fieldset": { borderColor: "rgba(255, 255, 255, 0.12)" },
                            "&:hover fieldset": { borderColor: "rgba(255, 255, 255, 0.25)" },
                            "&.Mui-focused fieldset": { borderColor: "#00f2fe" },
                          },
                        }}
                      />
                      <ValidationError prefix="Email" field="email" errors={state.errors} />
                    </Box>

                    {/* Subject / Scope */}
                    <Box>
                      <TextField
                        fullWidth
                        id="subject"
                        name="subject"
                        label="Project Scope or Subject"
                        variant="outlined"
                        InputLabelProps={{ sx: { color: "#94a3b8" } }}
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            color: "#ffffff",
                            backgroundColor: "rgba(255, 255, 255, 0.03)",
                            borderRadius: "14px",
                            "& fieldset": { borderColor: "rgba(255, 255, 255, 0.12)" },
                            "&:hover fieldset": { borderColor: "rgba(255, 255, 255, 0.25)" },
                            "&.Mui-focused fieldset": { borderColor: "#00f2fe" },
                          },
                        }}
                      />
                    </Box>

                    {/* Message Body */}
                    <Box>
                      <TextField
                        fullWidth
                        id="message"
                        name="message"
                        label="Your Message"
                        multiline
                        rows={4}
                        variant="outlined"
                        required
                        InputLabelProps={{ sx: { color: "#94a3b8" } }}
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            color: "#ffffff",
                            backgroundColor: "rgba(255, 255, 255, 0.03)",
                            borderRadius: "14px",
                            "& fieldset": { borderColor: "rgba(255, 255, 255, 0.12)" },
                            "&:hover fieldset": { borderColor: "rgba(255, 255, 255, 0.25)" },
                            "&.Mui-focused fieldset": { borderColor: "#00f2fe" },
                          },
                        }}
                      />
                      <ValidationError prefix="Message" field="message" errors={state.errors} />
                    </Box>

                    {/* Submit CTA */}
                    <Button
                      type="submit"
                      disabled={state.submitting}
                      endIcon={
                        state.submitting ? (
                          <CircularProgress size={18} sx={{ color: "#050811" }} />
                        ) : (
                          <SendIcon sx={{ fontSize: 18 }} />
                        )
                      }
                      sx={{
                        py: 1.6,
                        borderRadius: "14px",
                        fontSize: "14px",
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        background: "linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)",
                        color: "#050811",
                        boxShadow: "0 10px 25px -4px rgba(0, 242, 254, 0.45)",
                        transition: "all 0.3s ease",
                        "&:hover": {
                          background: "linear-gradient(135deg, #38bdf8 0%, #00f2fe 100%)",
                          transform: "translateY(-2px)",
                          boxShadow: "0 14px 28px -4px rgba(0, 242, 254, 0.6)",
                        },
                        "&:disabled": {
                          background: "rgba(255, 255, 255, 0.1)",
                          color: "#94a3b8",
                        },
                      }}
                    >
                      {state.submitting ? "Sending Dispatch..." : "Send Message"}
                    </Button>
                  </Stack>
                </form>
              )}
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export default FormTesting;