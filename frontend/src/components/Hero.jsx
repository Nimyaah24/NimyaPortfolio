import { TypeAnimation } from "react-type-animation";
import resume from "../assets/resume.pdf";
import {FaDownload} from "react-icons/fa";
import { motion } from "framer-motion";

function Hero() {
  return (
   <motion.section
  className="hero"
  id="home"
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: false, amount: 0.3 }}
>

      <p className="welcome ">
        WELCOME TO MY PORTFOLIO
      </p>

    <motion.h1
initial={{opacity:0,y:40}}
whileInView={{opacity:1,y:0}}
transition={{delay:0.2,duration:0.6}}
viewport={{once:false}}
>
Nimya K J
</motion.h1>


<motion.div
initial={{opacity:0}}
whileInView={{opacity:1}}
transition={{delay:0.5}}
viewport={{once:false}}
>
 <TypeAnimation
        sequence={[
          "MERN Stack Developer",
          2000,
          "Full Stack Developer",
          2000,
        ]}
        wrapper="h2"
        speed={55}
        repeat={Infinity}
        className="typing-text"
      />
</motion.div>


    <motion.p
className="desc"
initial={{opacity:0,y:30}}
whileInView={{opacity:1,y:0}}
transition={{delay:0.7,duration:0.6}}
viewport={{once:false}}
>
 <p className="desc">
        Building scalable web applications with the MERN stack.
        <br /> 
        Passionate about clean code, great UI and solving real world problems.
      </p>
</motion.p>

     
<motion.div
className="hero-btns"
initial={{opacity:0,y:30}}
whileInView={{opacity:1,y:0}}
transition={{delay:0.9,duration:0.6}}
viewport={{once:false}}
>
 <div className="hero-btns">
        <button className="primary">

<a
href="#projects"
className="primary"
>

View My Work

</a>

        </button>

        <button className="secondary"> <a
href={resume}
download
className="resume-btn"
><FaDownload />
&nbsp; Download Resume</a>
          
        </button>
      </div>
</motion.div>


     
<a href="#about" className="scroll-down">
  ↓
</a>
   </motion.section>
  );
}

export default Hero;