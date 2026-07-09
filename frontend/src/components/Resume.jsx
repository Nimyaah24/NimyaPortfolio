import { FaDownload } from "react-icons/fa";
import { motion } from "framer-motion";

function Resume() {
  return (
    <section className="resume-section" id="resume">
      <div className="resume-heading">
        <h4>MY CREDENTIALS</h4>
        <h2>Resume</h2>
      </div>

      <motion.div
  className="resume-card"
  initial={{ opacity: 0, scale: 0.85, y: 50 }}
  whileInView={{ opacity: 1, scale: 1, y: 0 }}
  transition={{
    duration: 0.8,
    ease: "easeOut",
  }}
  viewport={{ once: false, amount: 0.3 }}
>

        <div className="resume-icon">
          <FaDownload />
        </div>

        <h3>Nimya K J — Full Stack Developer</h3>

        <p>
          Download my resume to learn more about my skills,
          experience, and education.
        </p>

        <a
          href="/resume.pdf"
          download
          className="download-btn"
        >
          <FaDownload />
          &nbsp; Download Resume
        </a>

        <div className="resume-grid">

          <div className="resume-box">
            <h4>EDUCATION</h4>
            <p>Computer Science / IT</p>
          </div>

          <div className="resume-box">
            <h4>CERTIFICATIONS</h4>
            <p>MERN Stack Development</p>
          </div>

          <div className="resume-box">
            <h4>KEY SKILLS</h4>
            <p>React, Node.js, MongoDB</p>
          </div>

        </div>

      </motion.div>
    </section>
  );
}

export default Resume;