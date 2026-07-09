import { FaGithub, FaLinkedinIn, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

function Footer() {
  return (
   <motion.footer
  className="footer"
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 1 }}
  viewport={{ once: false }}
>
      <div className="footer-container">

        <div className="footer-left">
          <p>
            Designed & Built by <span>Nimya K J</span>
          </p>
        </div>

        <div className="footer-center">
          <a
            href="mailto:nimyakjinesh@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaEnvelope />
          </a>

          <a
            href="https://www.linkedin.com/in/nimya-k-j-4b1b85282"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedinIn />
          </a>

          <a
            href="https://github.com/Nimyaah24"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
          </a>
        </div>

        <div className="footer-right">
          <p>© 2024 Nimya K J. All rights reserved.</p>
        </div>

      </div>
    </motion.footer>
  );
}

export default Footer;