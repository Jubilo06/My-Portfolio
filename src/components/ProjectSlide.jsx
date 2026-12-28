import React, { useEffect, useRef } from "react";
import { Box, Typography, Stack, Button, IconButton, Chip, Tooltip } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import GitHubIcon from "@mui/icons-material/GitHub";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import fastbill from "../assets/fastbill.png";
import HeraldSphere from "../assets/HeraldSphere.png";
import quizapp from "../assets/quizapp.png";
import calculator from "../assets/calculator.png";
import tictactoe from "../assets/tictactoe.png";
import nitrotask from "../assets/nitrotask.png";
import food from "../assets/food.png";

gsap.registerPlugin(ScrollTrigger);

const projectsData = [
  {
    id: 1,
    title: "Herald Sphere Blog",
    category: "Full Stack",
    desc: "A digital publishing platform featuring rich-text authoring, nested comment threads with cascade moderation, public author profiles, and secure JWT authentication.",
    image: HeraldSphere,
    tags: ["React", "TailwindCSS", "Node.js", "Express", "MongoDB"],
    demoUrl: "https://heraldspheres.netlify.app",
    repoUrl: "https://github.com/Jubilo06",
  },
  {
    id: 2,
    title: "Fastbill Invoice App",
    category: "Full Stack",
    desc: "An automated billing and invoicing management suite designed for creating customizable client invoices, tracking payment lifecycles, and exporting financial summaries.",
    image: fastbill,
    tags: ["React", "TailwindCSS", "MongoDB", "Node.js", "Express"],
    demoUrl: "https://fastbill.netlify.app",
    repoUrl: "https://github.com/Jubilo06",
  },
  {
    id: 3,
    title: "Food Recipe Discovery Engine",
    category: "Frontend",
    desc: "A rich culinary discovery tool providing detailed ingredient specs, step-by-step cooking procedures, and responsive recipe search.",
    image: food,
    tags: ["React", "REST API", "CSS Modules", "Axios"],
    demoUrl: "https://cirockitchen.netlify.app",
    repoUrl: "https://github.com/Jubilo06",
  },
  {
    id: 4,
    title: "Interactive Quiz Application",
    category: "Frontend",
    desc: "Engaging quiz platform with dynamic question banks, live countdown timer, scoring engine, and post-round analytical feedback.",
    image: quizapp,
    tags: ["React", "JavaScript (ES6)", "CSS", "State Management"],
    demoUrl: "https://github.com/Jubilo06",
    repoUrl: "https://github.com/Jubilo06",
  },
  
  {
    id: 5,
    title: "Modern Todo & Task Suite",
    category: "Utilities",
    desc: "Feature-complete productivity tool with categorized tasks, persistent local storage, priority tagging, and clean list management.",
    image: nitrotask,
    tags: ["React", "Material UI" ,"Node.js", "Express", "MongoDB" , "Context API"],
    demoUrl: "https://nitrotask.netlify.app",
    repoUrl: "https://github.com/Jubilo06",
  }
  
];

export default function ProjectSlide({ activeFilter = "All" }) {
  const containerRef = useRef(null);

  const filteredProjects =
    activeFilter === "All"
      ? projectsData
      : projectsData.filter((p) => p.category.toLowerCase() === activeFilter.toLowerCase());

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-card",
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [filteredProjects]);

  return (
    <Box
      ref={containerRef}
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(3, minmax(0, 1fr))",
        },
        gap: 3.5,
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      {filteredProjects.map((project) => (
        <Box
          key={project.id}
          className="project-card"
          sx={{
            width: "100%",
            height: "100%",
            minWidth: 0, // Critical: forces exact equal width across columns
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            borderRadius: "24px",
            overflow: "hidden",
            background: "linear-gradient(145deg, rgba(20, 28, 46, 0.75) 0%, rgba(13, 18, 30, 0.85) 100%)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            backdropFilter: "blur(14px)",
            boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.5)",
            transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
            "&:hover": {
              transform: "translateY(-6px)",
              borderColor: "rgba(0, 242, 254, 0.4)",
              boxShadow: "0 20px 40px -10px rgba(0, 242, 254, 0.18)",
              "& .project-thumb": {
                transform: "scale(1.06)",
              },
            },
          }}
        >
          {/* Image Preview Container */}
          <Box
            sx={{
              position: "relative",
              width: "100%",
              height: "220px",
              overflow: "hidden",
              backgroundColor: "rgba(0, 0, 0, 0.3)",
              flexShrink: 0,
            }}
          >
            <Box
              component="img"
              src={project.image}
              alt={project.title}
              className="project-thumb"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top",
                transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            />

            {/* Category Pill Tag */}
            <Box
              sx={{
                position: "absolute",
                top: 14,
                left: 14,
                px: 1.5,
                py: 0.5,
                borderRadius: "12px",
                background: "rgba(11, 16, 27, 0.85)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
              }}
            >
              <Typography sx={{ fontSize: "11px", fontWeight: 700, color: "#00f2fe", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                {project.category}
              </Typography>
            </Box>
          </Box>

          {/* Card Body */}
          <Box
            sx={{
              p: { xs: 2.5, sm: 3 },
              display: "flex",
              flexDirection: "column",
              flexGrow: 1,
              justifyContent: "space-between",
            }}
          >
            <Box>
              {/* Title */}
              <Typography
                variant="h5"
                sx={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: "19px",
                  color: "#ffffff",
                  mb: 1.2,
                }}
              >
                {project.title}
              </Typography>

              {/* Description */}
              <Typography
                sx={{
                  fontSize: "13.5px",
                  lineHeight: 1.65,
                  color: "#94a3b8",
                  mb: 2.5,
                }}
              >
                {project.desc}
              </Typography>

              {/* Tech Stack Chips */}
              <Stack direction="row" flexWrap="wrap" gap={0.8} sx={{ mb: 3 }}>
                {project.tags.map((tag) => (
                  <Chip
                    key={tag}
                    label={tag}
                    size="small"
                    sx={{
                      fontSize: "11.5px",
                      fontWeight: 600,
                      color: "#cbd5e1",
                      bgcolor: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      borderRadius: "8px",
                    }}
                  />
                ))}
              </Stack>
            </Box>

            {/* Actions: Demo & GitHub Links */}
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              sx={{ pt: 1.5, borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}
            >
              <Button
                component="a"
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                endIcon={<ArrowOutwardIcon sx={{ fontSize: "16px !important" }} />}
                sx={{
                  color: "#00f2fe",
                  fontWeight: 700,
                  fontSize: "13px",
                  textTransform: "none",
                  p: 0,
                  "&:hover": {
                    color: "#38bdf8",
                    background: "transparent",
                  },
                }}
              >
                Live Preview
              </Button>

              <Tooltip title="View Source Code" arrow>
                <IconButton
                  component="a"
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    color: "#94a3b8",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    p: 0.8,
                    "&:hover": {
                      color: "#ffffff",
                      bgcolor: "rgba(255, 255, 255, 0.08)",
                      borderColor: "rgba(255, 255, 255, 0.25)",
                    },
                  }}
                >
                  <GitHubIcon sx={{ fontSize: 18 }} />
                </IconButton>
              </Tooltip>
            </Stack>
          </Box>
        </Box>
      ))}
    </Box>
  );
}