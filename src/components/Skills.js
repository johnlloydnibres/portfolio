import { motion } from "framer-motion";

function Skills() {
  const skillGroups = [
    {
      title: "Languages",
      skills: ["JavaScript", "TypeScript", "Python", "HTML", "CSS"],
    },
    {
      title: "Frameworks",
      skills: ["React", "Node.js", "Express", "Tailwind CSS"],
    },
    {
      title: "Tools",
      skills: ["Git", "VS Code", "GitHub", "Figma"],
    },
  ];

  return (
    <section id="skills" className="section">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="highlight">02.</span> Skills
      </motion.h2>
      <motion.p 
        style={{ maxWidth: '600px', marginBottom: '2.5rem', color: 'var(--muted)' }}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        A growing toolkit of languages, frameworks, and tools that I rely on to
        build fast, accessible, and maintainable web experiences.
      </motion.p>
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <motion.div 
            key={group.title} 
            className="card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 + (index * 0.1) }}
          >
            <h3>{group.title}</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.8rem", marginTop: '1.5rem' }}>
              {group.skills.map((skill) => (
                <span key={skill} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
