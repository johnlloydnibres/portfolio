import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function Projects() {
  const [selectedId, setSelectedId] = useState(null);

  const projects = [
    {
      id: "1",
      title: "e-Vital Capstone",
      image: "/projects/evital-logo.png",
      description:
        "A self-service kiosk that allows individuals to check vital signs and receive instant health data securely.",
      liveUrl: "https://evitalcapstoneproject.vercel.app/?fbclid=IwY2xjawRiymtleHRuA2FlbQIxMABicmlkETFFRmkzbDFSQ1U5NVNMbmpPc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHo6IiTmkKPIWm-1z0Wv6FXNlpyFjEsngeKcYoTOxRCjn0kCodIcvWMyfBoZz_aem_s9V0LPvwy_PPdCKXG2UgXQ",
      repoUrl: "#",
    },
    {
      id: "2",
      title: "Chic Station Payroll",
      image: "/projects/chic-station-logo.jpg",
      description:
        "A payroll management system built with React. Streamlines employee salary computation, attendance tracking, and payroll report generation exclusively for Chic Station.",
      liveUrl: "https://chic-station-payroll.vercel.app/",
      repoUrl: "#",
    },
    {
      id: "3",
      title: "Sweetcraves",
      image: "/projects/sweetcraves-logo.jpg",
      description:
        "An artisan cake shop website featuring a curated menu of custom birthday cakes, wedding cakes, cupcakes, and more. Built with React, elegant typography, and an ordering experience.",
      liveUrl: "https://sweetcraves.vercel.app/",
      repoUrl: "#",
    },
  ];

  return (
    <section id="projects" className="section" style={{ position: "relative" }}>
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="highlight">03.</span> Projects
      </motion.h2>
      <div className="projects">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            layoutId={project.id}
            onClick={() => setSelectedId(project.id)}
            className="project-card"
            style={{ cursor: "pointer" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -5, borderColor: "var(--accent)" }}
          >
            <motion.div className="project-hero">
              <img
                src={project.image}
                alt={project.title}
                className="project-hero-img"
              />
            </motion.div>
            <motion.div className="project-body">
              <h3 style={{ margin: "0 0 0.5rem 0", fontSize: "1.3rem", color: "var(--accent)", fontFamily: "'Space Mono', monospace" }}>
                {project.title}
              </h3>
              <p>{project.description}</p>
              <div className="project-links">
                <span className="link-pill" style={{ color: "var(--accent)", border: "none", padding: 0 }}>
                  Click to expand &rarr;
                </span>
              </div>
            </motion.div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {selectedId && (
          <motion.div
            className="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedId(null)}
            style={{
              position: "fixed",
              top: 0, left: 0, right: 0, bottom: 0,
              background: "rgba(0,0,0,0.8)",
              zIndex: 90,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "1rem"
            }}
          >
            {projects.filter(p => p.id === selectedId).map(project => (
              <motion.article
                key={project.id}
                layoutId={selectedId}
                className="project-card expanded"
                onClick={(e) => e.stopPropagation()}
                style={{ width: "100%", maxWidth: "600px", zIndex: 100, cursor: "default", background: "var(--bg)", border: "1px solid var(--accent)", boxShadow: "0 0 40px rgba(0, 255, 136, 0.2)" }}
              >
                <motion.div className="project-hero" style={{ height: "200px" }}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-hero-img"
                  />
                </motion.div>
                <motion.div className="project-body">
                  <h3 style={{ margin: "0 0 0.75rem 0", fontSize: "1.6rem", color: "var(--accent)", fontFamily: "'Space Mono', monospace" }}>
                    {project.title}
                  </h3>
                  <p style={{ fontSize: "1.1rem" }}>{project.description}</p>
                  <div className="project-links" style={{ marginTop: "1rem" }}>
                    <a className="link-pill" href={project.liveUrl} target="_blank" rel="noreferrer">
                      Live demo
                    </a>
                    <a className="link-pill" href={project.repoUrl} target="_blank" rel="noreferrer">
                      Source
                    </a>
                    <button className="link-pill" onClick={() => setSelectedId(null)} style={{ background: "transparent", cursor: "pointer", marginLeft: "auto", color: "var(--text)" }}>
                      Close
                    </button>
                  </div>
                </motion.div>
              </motion.article>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Projects;
