// import React, { useEffect, useRef } from "react";
// import { Box, Stack, Typography, Grid, Chip } from "@mui/material";
// import CodeIcon from "@mui/icons-material/Code";
// import TerminalIcon from "@mui/icons-material/Terminal";
// import StorageIcon from "@mui/icons-material/Storage";
// import SpeedIcon from "@mui/icons-material/Speed";
// import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// function Skills() {
//   const sectionRef = useRef(null);
//   const headerRef = useRef(null);
//   const cardsRef = useRef(null);

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       // Header reveal
//       gsap.fromTo(
//         headerRef.current.children,
//         { opacity: 0, y: 30 },
//         {
//           opacity: 1,
//           y: 0,
//           duration: 0.9,
//           stagger: 0.15,
//           ease: "power3.out",
//           scrollTrigger: {
//             trigger: sectionRef.current,
//             start: "top 80%",
//           },
//         }
//       );

//       // Bento cards staggered entrance
//       gsap.fromTo(
//         cardsRef.current.children,
//         { opacity: 0, y: 40, scale: 0.97 },
//         {
//           opacity: 1,
//           y: 0,
//           scale: 1,
//           duration: 0.85,
//           stagger: 0.15,
//           ease: "power3.out",
//           scrollTrigger: {
//             trigger: cardsRef.current,
//             start: "top 80%",
//           },
//         }
//       );
//     }, sectionRef);

//     return () => ctx.revert();
//   }, []);

//   const skillCategories = [
//     {
//       title: "Frontend Architecture",
//       icon: <CodeIcon sx={{ color: "#00f2fe", fontSize: 28 }} />,
//       glowColor: "rgba(0, 242, 254, 0.25)",
//       description: "Crafting reactive, pixel-perfect user interfaces with modern component design and state workflows.",
//       skills: [
//         "ReactJS",
//         "JavaScript (ES6+)",
//         "HTML5 / CSS3",
//         "SCSS",
//         "React MUI",
//         "React Redux",
//         "Responsive UI/UX",
//       ],
//     },
//     {
//       title: "Backend & Systems",
//       icon: <TerminalIcon sx={{ color: "#38bdf8", fontSize: 28 }} />,
//       glowColor: "rgba(56, 189, 248, 0.25)",
//       description: "Designing robust server architectures, secure APIs, and performant server-side data pipelines.",
//       skills: [
//         "Node.js",
//         "Express.js",
//         "Django (Python)",
//         "RESTful APIs",
//         "JWT Authentication",
//         "CRUD Architecture",
//       ],
//     },
//     {
//       title: "Databases & Storage",
//       icon: <StorageIcon sx={{ color: "#818cf8", fontSize: 28 }} />,
//       glowColor: "rgba(129, 140, 248, 0.25)",
//       description: "Architecting persistent data schemas, database queries, and indexing for optimal retrieval speed.",
//       skills: [
//         "MongoDB",
//         "PostgreSQL",
//         "Mongoose ODM",
//         "Data Modeling",
//         "Database Indexing",
//       ],
//     },
//     {
//       title: "Optimization & Workflow",
//       icon: <SpeedIcon sx={{ color: "#c084fc", fontSize: 28 }} />,
//       glowColor: "rgba(192, 132, 252, 0.25)",
//       description: "Enforcing modern development hygiene, search engine indexing, and Core Web Vitals optimization.",
//       skills: [
//         "SEO Optimization",
//         "Git & GitHub",
//         "API Testing",
//         "Web Accessibility",
//         "Performance Tuning",
//       ],
//     },
//   ];

//   return (
//     <Box
//       ref={sectionRef}
//       component="section"
//       id="skills"
//       sx={{
//         position: "relative",
//         py: { xs: 12, md: 18 },
//         px: { xs: 3, sm: 6, md: 10, lg: 16 },
//         overflow: "hidden",
//       }}
//     >
//       {/* Background Ambient Glow */}
//       <Box
//         sx={{
//           position: "absolute",
//           top: "30%",
//           left: "50%",
//           transform: "translate(-50%, -50%)",
//           width: "600px",
//           height: "600px",
//           borderRadius: "50%",
//           background: "radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%)",
//           filter: "blur(80px)",
//           pointerEvents: "none",
//           zIndex: 0,
//         }}
//       />

//       <Box sx={{ position: "relative", zIndex: 1, maxWidth: "1280px", mx: "auto" }}>
//         {/* ========================================================
//             HEADER SECTION
//         ========================================================= */}
//         <Box ref={headerRef} sx={{ textAlign: "center", mb: { xs: 7, md: 10 } }}>
//           {/* Eyebrow */}
//           <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1.5, mb: 2 }}>
//             <Box sx={{ width: 20, height: 2, bgcolor: "#00f2fe", borderRadius: 1 }} />
//             <Typography
//               sx={{
//                 fontSize: "13px",
//                 fontWeight: 700,
//                 letterSpacing: "0.2em",
//                 textTransform: "uppercase",
//                 color: "#00f2fe",
//               }}
//             >
//               02. Technical Capabilities
//             </Typography>
//             <Box sx={{ width: 20, height: 2, bgcolor: "#00f2fe", borderRadius: 1 }} />
//           </Box>

//           {/* Headline */}
//           <Typography
//             variant="h2"
//             sx={{
//               fontFamily: "'Syne', sans-serif",
//               fontWeight: 800,
//               fontSize: { xs: "2.2rem", sm: "2.8rem", md: "3.5rem" },
//               lineHeight: 1.15,
//               color: "#ffffff",
//               mb: 2.5,
//               letterSpacing: "-0.02em",
//             }}
//           >
//             Skills & Core Technologies
//           </Typography>

//           {/* Subtitle */}
//           <Typography
//             sx={{
//               fontSize: { xs: "15px", sm: "17px" },
//               lineHeight: 1.7,
//               color: "#cbd5e1",
//               maxWidth: "680px",
//               mx: "auto",
//               fontWeight: 400,
//             }}
//           >
//             A balanced stack of frontend craftsmanship and resilient backend architecture, engineered with clean code and modern industry practices.
//           </Typography>
//         </Box>

//         {/* ========================================================
//             BENTO GRID SKILL CARDS
//         ========================================================= */}
//         <Grid ref={cardsRef} container spacing={3.5}>
//           {skillCategories.map((cat) => (
//             <Grid item xs={12} md={6} key={cat.title}>
//               <Box
//                 sx={{
//                   height: "100%",
//                   p: { xs: 3.5, sm: 4.5 },
//                   borderRadius: "24px",
//                   background: "linear-gradient(145deg, rgba(20, 28, 46, 0.75) 0%, rgba(13, 18, 30, 0.85) 100%)",
//                   border: "1px solid rgba(255, 255, 255, 0.12)",
//                   backdropFilter: "blur(14px)",
//                   boxShadow: "0 10px 30px -8px rgba(0, 0, 0, 0.5)",
//                   display: "flex",
//                   flexDirection: "column",
//                   justifyContent: "space-between",
//                   transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
//                   position: "relative",
//                   overflow: "hidden",
//                   "&:hover": {
//                     transform: "translateY(-5px)",
//                     borderColor: "rgba(0, 242, 254, 0.4)",
//                     boxShadow: `0 20px 40px -10px ${cat.glowColor}`,
//                     "& .cat-icon-container": {
//                       transform: "scale(1.1) rotate(5deg)",
//                       borderColor: "rgba(0, 242, 254, 0.6)",
//                     },
//                   },
//                 }}
//               >
//                 {/* Top Info */}
//                 <Box>
//                   <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
//                     <Box
//                       className="cat-icon-container"
//                       sx={{
//                         width: 52,
//                         height: 52,
//                         borderRadius: "14px",
//                         bgcolor: "rgba(255, 255, 255, 0.05)",
//                         border: "1px solid rgba(255, 255, 255, 0.12)",
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         transition: "all 0.3s ease",
//                       }}
//                     >
//                       {cat.icon}
//                     </Box>

//                     <Typography
//                       variant="h5"
//                       sx={{
//                         fontFamily: "'Syne', sans-serif",
//                         fontWeight: 700,
//                         fontSize: { xs: "20px", sm: "22px" },
//                         color: "#ffffff",
//                       }}
//                     >
//                       {cat.title}
//                     </Typography>
//                   </Box>

//                   <Typography
//                     sx={{
//                       fontSize: "14.5px",
//                       lineHeight: 1.7,
//                       color: "#94a3b8",
//                       mb: 3.5,
//                       fontWeight: 400,
//                     }}
//                   >
//                     {cat.description}
//                   </Typography>
//                 </Box>

//                 {/* Skills Interactive Tag Cloud */}
//                 <Stack direction="row" flexWrap="wrap" gap={1.2}>
//                   {cat.skills.map((skill) => (
//                     <Chip
//                       key={skill}
//                       icon={<CheckCircleOutlineIcon sx={{ fontSize: "16px !important", color: "#00f2fe !important" }} />}
//                       label={skill}
//                       sx={{
//                         px: 1.2,
//                         py: 2.2,
//                         borderRadius: "12px",
//                         fontSize: "13.5px",
//                         fontWeight: 600,
//                         color: "#f8fafc",
//                         background: "rgba(255, 255, 255, 0.04)",
//                         border: "1px solid rgba(255, 255, 255, 0.1)",
//                         transition: "all 0.25s ease",
//                         "&:hover": {
//                           background: "rgba(0, 242, 254, 0.1)",
//                           borderColor: "rgba(0, 242, 254, 0.4)",
//                           color: "#00f2fe",
//                           transform: "translateY(-2px)",
//                         },
//                       }}
//                     />
//                   ))}
//                 </Stack>
//               </Box>
//             </Grid>
//           ))}
//         </Grid>
//       </Box>
//     </Box>
//   );
// }

// export default Skills;

import React, { useEffect, useRef } from "react";
import { Box, Stack, Typography, Chip } from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";
import TerminalIcon from "@mui/icons-material/Terminal";
import StorageIcon from "@mui/icons-material/Storage";
import SpeedIcon from "@mui/icons-material/Speed";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Skills() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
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

      // Bento cards staggered entrance
      gsap.fromTo(
        cardsRef.current.children,
        { opacity: 0, y: 40, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const skillCategories = [
    {
      title: "Frontend Architecture",
      icon: <CodeIcon sx={{ color: "#00f2fe", fontSize: 28 }} />,
      glowColor: "rgba(0, 242, 254, 0.25)",
      description:
        "Crafting reactive, pixel-perfect user interfaces with modern component design and state workflows.",
      skills: [
        "ReactJS",
        "JavaScript (ES6+)",
        "HTML5 / CSS3",
        "SCSS",
        "TailwindCSS",
        "React MUI",
        "React Redux",
        "Responsive UI/UX",
      ],
    },
    {
      title: "Backend & Systems",
      icon: <TerminalIcon sx={{ color: "#38bdf8", fontSize: 28 }} />,
      glowColor: "rgba(56, 189, 248, 0.25)",
      description:
        "Designing robust server architectures, secure APIs, and performant server-side data pipelines.",
      skills: [
        "Node.js",
        "Express.js",
        "Django (Python)",
        "RESTful APIs",
        "JWT Authentication",
        "CRUD Architecture",
      ],
    },
    {
      title: "Databases & Storage",
      icon: <StorageIcon sx={{ color: "#818cf8", fontSize: 28 }} />,
      glowColor: "rgba(129, 140, 248, 0.25)",
      description:
        "Architecting persistent data schemas, database queries, and indexing for optimal retrieval speed.",
      skills: [
        "MongoDB",
        "PostgreSQL",
        "Mongoose ODM",
        "Data Modeling",
        "Database Indexing",
      ],
    },
    {
      title: "Optimization & Workflow",
      icon: <SpeedIcon sx={{ color: "#c084fc", fontSize: 28 }} />,
      glowColor: "rgba(192, 132, 252, 0.25)",
      description:
        "Enforcing modern development hygiene, search engine indexing, and Core Web Vitals optimization.",
      skills: [
        "SEO Optimization",
        "Git & GitHub",
        "API Testing",
        "Web Accessibility",
        "Performance Tuning",
      ],
    },
  ];

  return (
    <Box
      ref={sectionRef}
      component="section"
      id="skills"
      sx={{
        position: "relative",
        py: { xs: 12, md: 18 },
        px: { xs: 3, sm: 6, md: 10, lg: 16 },
        overflow: "hidden",
      }}
    >
      {/* Background Ambient Glow */}
      <Box
        sx={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%)",
          filter: "blur(80px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <Box sx={{ position: "relative", zIndex: 1, maxWidth: "1280px", mx: "auto" }}>
        {/* ========================================================
            HEADER SECTION
        ========================================================= */}
        <Box ref={headerRef} sx={{ textAlign: "center", mb: { xs: 7, md: 10 } }}>
          <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1.5, mb: 2 }}>
            <Box sx={{ width: 20, height: 2, bgcolor: "#00f2fe", borderRadius: 1 }} />
            <Typography
              sx={{
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#00f2fe",
              }}
            >
              02. Technical Capabilities
            </Typography>
            <Box sx={{ width: 20, height: 2, bgcolor: "#00f2fe", borderRadius: 1 }} />
          </Box>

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
            Skills & Core Technologies
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "15px", sm: "17px" },
              lineHeight: 1.7,
              color: "#cbd5e1",
              maxWidth: "680px",
              mx: "auto",
              fontWeight: 400,
            }}
          >
            A balanced stack of frontend craftsmanship and resilient backend architecture, engineered with clean code and modern industry practices.
          </Typography>
        </Box>

        {/* ========================================================
            BENTO GRID SKILL CARDS (Strict 50/50 Equal Widths)
        ========================================================= */}
        <Box
          ref={cardsRef}
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(2, minmax(0, 1fr))",
            },
            gap: 3.5,
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          {skillCategories.map((cat) => (
            <Box
              key={cat.title}
              sx={{
                width: "100%",
                height: "100%",
                minWidth: 0, // Prevents flex children blowout
                boxSizing: "border-box",
                p: { xs: 3.5, sm: 4.5 },
                borderRadius: "24px",
                background: "linear-gradient(145deg, rgba(20, 28, 46, 0.75) 0%, rgba(13, 18, 30, 0.85) 100%)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                backdropFilter: "blur(14px)",
                boxShadow: "0 10px 30px -8px rgba(0, 0, 0, 0.5)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
                position: "relative",
                overflow: "hidden",
                "&:hover": {
                  transform: "translateY(-5px)",
                  borderColor: "rgba(0, 242, 254, 0.4)",
                  boxShadow: `0 20px 40px -10px ${cat.glowColor}`,
                  "& .cat-icon-container": {
                    transform: "scale(1.1) rotate(5deg)",
                    borderColor: "rgba(0, 242, 254, 0.6)",
                  },
                },
              }}
            >
              {/* Top Info */}
              <Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
                  <Box
                    className="cat-icon-container"
                    sx={{
                      width: 52,
                      height: 52,
                      borderRadius: "14px",
                      bgcolor: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.12)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.3s ease",
                      flexShrink: 0,
                    }}
                  >
                    {cat.icon}
                  </Box>

                  <Typography
                    variant="h5"
                    sx={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 700,
                      fontSize: { xs: "20px", sm: "22px" },
                      color: "#ffffff",
                    }}
                  >
                    {cat.title}
                  </Typography>
                </Box>

                <Typography
                  sx={{
                    fontSize: "14.5px",
                    lineHeight: 1.7,
                    color: "#94a3b8",
                    mb: 3.5,
                    fontWeight: 400,
                  }}
                >
                  {cat.description}
                </Typography>
              </Box>

              {/* Skills Interactive Tag Cloud */}
              <Stack direction="row" flexWrap="wrap" gap={1.2}>
                {cat.skills.map((skill) => (
                  <Chip
                    key={skill}
                    icon={<CheckCircleOutlineIcon sx={{ fontSize: "16px !important", color: "#00f2fe !important" }} />}
                    label={skill}
                    sx={{
                      px: 1.2,
                      py: 2.2,
                      borderRadius: "12px",
                      fontSize: "13.5px",
                      fontWeight: 600,
                      color: "#f8fafc",
                      background: "rgba(255, 255, 255, 0.04)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      transition: "all 0.25s ease",
                      "&:hover": {
                        background: "rgba(0, 242, 254, 0.1)",
                        borderColor: "rgba(0, 242, 254, 0.4)",
                        color: "#00f2fe",
                        transform: "translateY(-2px)",
                      },
                    }}
                  />
                ))}
              </Stack>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default Skills;