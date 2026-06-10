import { motion } from "framer-motion";

function About() {
  return (
    <section id="about" className="section">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="highlight">01.</span> About Me
      </motion.h2>
      <div className="grid grid-2" style={{ alignItems: "start" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p>
            I'm an aspiring IT student and beginner developer passionate about
            creating clean, user-centered web experiences. I enjoy learning
            modern web technologies and bringing ideas to life through code.
          </p>
          <p>
            My focus is on building responsive interfaces, writing readable
            code, and improving continuously—one project at a time.
          </p>
        </motion.div>
        <motion.div 
          className="card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3>What I bring</h3>
          <ul style={{ paddingLeft: '1.2rem', color: 'var(--muted)', marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <li>Curiosity and a growth mindset</li>
            <li>Attention to detail and clean design</li>
            <li>Strong fundamentals in HTML, CSS, and JavaScript</li>
            <li>Willingness to learn new tools and workflows</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
