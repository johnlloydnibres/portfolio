import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const certifications = [
  {
    id: "dswd-ojt-completion",
    title: "Certificate of Completion — OJT Program",
    issuer: "DSWD Field Office XI",
    date: "June 2, 2026",
    description: "Completed 486 hours of On-the-Job Training at the Department of Social Welfare and Development Field Office XI. Demonstrated dedication and technical proficiency through the development of the Performance Management System Project for the Pantawid Pamilyang Pilipino Program (4Ps) of Davao Region.",
    image: "/certificates/dswd-ojt-completion.jpg",
    tags: ["OJT", "DSWD", "Government", "System Development"]
  },
  {
    id: "hcdc-recognition-evital",
    title: "Certificate of Recognition (1st Runner Up)",
    issuer: "Holy Cross of Davao College",
    date: "March 18, 2026",
    description: "Awarded as First Runner Up in Sustainable Development Goal (SDG) 9 (Industry, Innovation, and Infrastructure) and SDG 3 (Good Health and Well-Being) for the capstone project 'eVital: Prototype Health Check-Up Kiosk for Local Communities' during TechnoFair 2026.",
    image: "/certificates/hcdc-recognition-evital.jpg",
    tags: ["Capstone Project", "SDGs", "IoT Kiosk", "Award Winner"]
  },
  {
    id: "hcdc-presenter-evital",
    title: "Certificate of Recognition (Paper Presenter)",
    issuer: "Holy Cross of Davao College",
    date: "May 13, 2026",
    description: "Recognized for outstanding contribution as a Research Paper Presenter for the study entitled 'eVital: Prototype Health Check-Up Kiosk for Local Communities' at the 2026 CET Research Conference.",
    image: "/certificates/hcdc-presenter-evital.jpg",
    tags: ["Research", "Paper Presentation", "Academic Conference"]
  },
  {
    id: "php-mysql-forum",
    title: "PHP with MySQL: Build Complete Forum with Admin Panel",
    issuer: "Udemy (Web Coding)",
    date: "June 2, 2026",
    description: "Mastered PHP backend fundamentals, user role authorization, interactive forum features (threads, replies, likes), and built a fully functional administration control panel with MySQL databases.",
    image: "/certificates/php-mysql-forum.jpg",
    tags: ["PHP", "MySQL", "Web Coding", "Admin Panel"]
  },
  {
    id: "html-css-js-fullstack",
    title: "HTML, CSS, Java, & JavaScript: Full Stack Course",
    issuer: "Udemy (Sara Academy)",
    date: "June 2, 2026",
    description: "Acquired fundamental full stack engineering principles, styling responsive layouts with CSS grid and flexbox, modern interactive JavaScript programming, and core object-oriented programming concepts in Java.",
    image: "/certificates/html-css-js-fullstack.jpg",
    tags: ["Full Stack", "JavaScript", "HTML/CSS", "Java"]
  },
  {
    id: "php-mysql-projects",
    title: "PHP with MySQL: Build 7 PHP and MySQL Projects",
    issuer: "Udemy (Web Coding)",
    date: "June 2, 2026",
    description: "Strengthened dynamic web development abilities by creating 7 separate projects, focusing on SQL queries, MVC patterns, AJAX integrations, security controls, and CRUD operations.",
    image: "/certificates/php-mysql-projects.jpg",
    tags: ["PHP", "MySQL", "CRUD", "Project-Based Learning"]
  }
];

function Certifications() {
  const [activeImage, setActiveImage] = useState(null);

  return (
    <section id="certifications" className="section" style={{ position: "relative" }}>
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="highlight">04.</span> Certifications
      </motion.h2>

      <motion.p
        style={{ maxWidth: "600px", marginBottom: "2.5rem", color: "var(--muted)" }}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        A collection of professional certifications and academic honors recognizing 
        my technical capabilities, academic contributions, and continuous learning journey.
      </motion.p>

      <div className="certifications-grid">
        {certifications.map((cert, index) => (
          <motion.article
            key={cert.id}
            className="cert-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
          >
            <div className="cert-image-container" onClick={() => setActiveImage(cert.image)}>
              <img src={cert.image} alt={cert.title} className="cert-thumbnail" />
              <div className="cert-image-overlay">
                <span className="view-badge">View Certificate &rarr;</span>
              </div>
            </div>
            <div className="cert-body">
              <div className="cert-meta">
                <span className="cert-issuer">{cert.issuer}</span>
                <span className="cert-date">{cert.date}</span>
              </div>
              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-desc">{cert.description}</p>
              <div className="cert-tags">
                {cert.tags.map((tag) => (
                  <span key={tag} className="skill-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {activeImage && (
          <motion.div
            className="overlay lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImage(null)}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(0, 0, 0, 0.9)",
              zIndex: 90,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "2rem"
            }}
          >
            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: "relative",
                maxWidth: "90%",
                maxHeight: "85vh",
                display: "flex",
                flexDirection: "column",
                alignItems: "center"
              }}
            >
              <img
                src={activeImage}
                alt="Enlarged Certificate"
                style={{
                  width: "100%",
                  height: "auto",
                  maxHeight: "80vh",
                  borderRadius: "8px",
                  boxShadow: "0 0 50px rgba(0, 255, 136, 0.25)",
                  border: "1px solid var(--border-hover)",
                  objectFit: "contain"
                }}
              />
              <button
                className="btn btn-secondary"
                onClick={() => setActiveImage(null)}
                style={{
                  marginTop: "1.5rem",
                  padding: "0.6rem 1.4rem",
                  background: "rgba(12, 12, 12, 0.8)",
                  borderRadius: "20px",
                  borderColor: "var(--accent)"
                }}
              >
                Close View
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Certifications;
