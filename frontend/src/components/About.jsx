import profile from "../assets/profile.jpg";
import { motion } from "framer-motion";


function About() {
  return (
    <section className="about"  id="about" >

      <h4>GET TO KNOW ME</h4>

      <h2 className="" >About Me</h2>

      <div className="about-container">

       <motion.div
className="about-image"
initial={{x:-100,opacity:0}}
whileInView={{x:0,opacity:1}}
transition={{duration:0.8}}
viewport={{once:false}}
>
            <div className="corner-box"></div>
          <img src={profile} />
      </motion.div>

       <motion.div
className="about-content"
initial={{x:100,opacity:0}}
whileInView={{x:0,opacity:1}}
transition={{duration:0.8}}
viewport={{once:false}}
>

          <h3>Full Stack Developer</h3>

          <p>
            I'm a passionate Full Stack Developer with expertise in the MERN stack. I love building scalable web applications and solving complex problems with clean, efficient code.
          </p>

          <p>
            With a strong foundation in both frontend and backend technologies, I bring ideas to life through thoughtful design and robust engineering. I'm always eager to learn new technologies and take on challenging projects.
          </p>

          <motion.div
className="stats"
initial={{opacity:0,y:50}}
whileInView={{opacity:1,y:0}}
transition={{delay:0.5,duration:0.6}}
viewport={{once:false}}
>

            <div className="stat-card">
              <h1>6+</h1>
              <span>Projects</span>
            </div>

            <div className="stat-card">
              <h1>10+</h1>
              <span>Technologies</span>
            </div>

            <div className="stat-card">
              <h1>1</h1>
              <span>Year Exp.</span>
            </div>

         </motion.div>

        </motion.div>

      </div>

    </section>
  );
}

export default About;