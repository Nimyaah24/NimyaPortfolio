import { motion } from "framer-motion";



const skills = {
  FRONTEND: [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React.js",
    "Bootstrap",
    "Tailwind CSS",
  ],

  BACKEND: [
    "Node.js",
    "Express.js",
    "REST APIs",
  ],

  DATABASE: [
    "MongoDB",
    "MySQL",
  ],

  TOOLS: [
    "Git",
    "GitHub",
    "VS Code",
    "Postman",
  ],

  OTHERS: [
    "Technical Support",
    "Problem Solving",
  ],
};

function Skills() {
  return (
   <motion.section
  className="skills"
  id="skills"
  initial={{ opacity: 0, y: 70 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: false }}
>

      <h4>WHAT I WORK WITH</h4>

      <h2 >Skills</h2>

      {Object.entries(skills).map(([category, items]) => (
        <div className="skill-box" key={category}>

          <h3>{category}</h3>

          <div className="tags">
            {items.map((item,index) => (
             <motion.span
  key={item}
  initial={{ opacity: 0, scale: 0.5 }}
  whileInView={{ opacity: 1, scale: 1 }}
  transition={{
    duration: 0.3,
    delay: index * 0.08,
  }}
  viewport={{ once: false }}
>
  {item}
</motion.span>
            ))}
          </div>

        </div>
      ))}
    </motion.section>
  );
}

export default Skills;