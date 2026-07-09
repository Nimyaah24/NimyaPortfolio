import {
  FaEnvelope,
  FaLinkedinIn,
  FaGithub,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { motion } from "framer-motion";


function Contact() {
  return (
  <motion.section
  className="contact-section"
  id="contact"
  initial={{ opacity: 0, y: 70 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: false }}
>
      <div className="contact-heading">
        <h4>LET'S CONNECT</h4>
        <h2>Contact</h2>
      </div>

      <div className="contact-container">

        {/* Left Side */}

      <motion.div
  className="contact-info"
  initial={{ x: -80, opacity: 0 }}
  whileInView={{ x: 0, opacity: 1 }}
  transition={{ duration: 0.7 }}
  viewport={{ once: false }}
>
          <h3>Get in Touch</h3>

          <p>
            I'm currently open to new opportunities. Whether you have a
            project in mind, a question, or just want to say hi — my inbox
            is always open!
          </p>

          <div className="info-item">
            <div className="info-icon">
              <FaEnvelope />
            </div>
            <div>
              <span>Email</span>
              <h4>nimyakjinesh@gmail.com</h4>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">
              <FaLinkedinIn />
            </div>
            <div>
              <span>LinkedIn</span>
              <h4>linkedin.com/in/nimya-k-j-4b1b85282</h4>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">
              <FaGithub />
            </div>
            <div>
              <span>GitHub</span>
              <h4>github.com/Nimyaah24</h4>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">
              <FaMapMarkerAlt />
            </div>
            <div>
              <span>Location</span>
              <h4>Kerala, India</h4>
            </div>
          </div>

         <div className="social-links">
  <a
    href="https://github.com/Nimyaah24"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaGithub />
  </a>

  <a
    href="https://www.linkedin.com/in/nimya-k-j-4b1b85282"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaLinkedinIn />
  </a>

  <a href="mailto:nimyakjinesh@gmail.com">
    <FaEnvelope />
  </a>
</div>
        </motion.div>

        {/* Right Side */}

        <motion.div
  className="contact-form-card"
  initial={{ x: 80, opacity: 0 }}
  whileInView={{ x: 0, opacity: 1 }}
  transition={{ duration: 0.7 }}
  viewport={{ once: false }}
>
          <form>
            <label>Name</label>
            <input type="text" placeholder="Your name" />

            <label>Email</label>
            <input type="email" placeholder="your@email.com" />

            <label>Message</label>
            <textarea
              rows="6"
              placeholder="Tell me about your project or opportunity..."
            ></textarea>

            <button type="submit" className="contact-btn">
              <FaEnvelope />
              <span>Send Message</span>
            </button>
          </form>
        </motion.div>

      </div>
     </motion.section>
  );
}

export default Contact;