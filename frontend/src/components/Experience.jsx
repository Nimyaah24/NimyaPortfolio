import { motion } from "framer-motion";


function Experience() {
  return (
    <motion.section
className="career-section"
id="experience"
initial={{opacity:0,y:70}}
whileInView={{opacity:1,y:0}}
transition={{duration:.8}}
viewport={{once:false}}
>
      <div className="career-heading">
        <h4>MY JOURNEY</h4>
        <h2>Experience</h2>
      </div>

      <div className="career-timeline">

        {/* KRION */}

        <motion.div
className="career-item"
initial={{opacity:0,x:-80}}
whileInView={{opacity:1,x:0}}
transition={{ duration: 0.6, delay: 0 }}
viewport={{once:false}}
>
          <div className="career-card">
            <div className="career-top">
              <h3>MERN Stack Development Trainee</h3>
              <span className="career-date">Feb 2026 - June 2026</span>
            </div>

            <h4>KRION Consulting Pvt Ltd – DDU-GKY, Adoor, Kerala</h4>

            <ul className="career-list">
              <li>
                Currently pursuing hands-on training in MongoDB, Express.js,
                React.js, and Node.js.
              </li>
              <li>
                Developing full stack web applications with frontend and backend
                integration.
              </li>
              <li>
                Learning REST API development, CRUD operations,
                authentication, and database management.
              </li>
              <li>
                Working with Git & GitHub for version control and project
                collaboration.
              </li>
            </ul>
          </div>
        </motion.div>

        {/* LUMINAR */}

       <motion.div
className="career-item"
initial={{opacity:0,x:-80}}
whileInView={{opacity:1,x:0}}
transition={{ duration: 0.6, delay: 0.2 }}
viewport={{once:false}}
>
          <div className="career-card">
            <div className="career-top">
              <h3>MERN Stack Developer Intern</h3>
              <span className="career-date">Feb 2024 - Aug 2024</span>
            </div>

            <h4>Luminar Technolab – Kochi, Kerala</h4>

            <ul className="career-list">
              <li>
                Developed responsive user interfaces using React.js, HTML, CSS,
                and Bootstrap, improving user engagement and performance.
              </li>
              <li>
                Built secure RESTful APIs using Node.js and Express.js,
                supporting scalable backend operations.
              </li>
              <li>
                Implemented full CRUD functionality with MongoDB, improving
                data management efficiency.
              </li>
              <li>
                Integrated frontend and backend using Axios and Fetch API.
              </li>
              <li>
                Implemented JWT-based authentication and secure user session
                management.
              </li>
              <li>
                Deployed applications using Netlify, Vercel, and Render.
              </li>
              <li>
                Used Git and GitHub for version control, collaboration, and
                code reviews.
              </li>
            </ul>
          </div>
      </motion.div>

        {/* AABASOFT */}

        <motion.div
className="career-item"
initial={{opacity:0,x:-80}}
whileInView={{opacity:1,x:0}}
transition={{ duration: 0.6, delay: 0.4 }}
viewport={{once:false}}
>
          <div className="career-card">
            <div className="career-top">
              <h3>Technical Support Engineer</h3>
              <span className="career-date">Aug 2024 - Feb 2025</span>
            </div>

            <h4>Aabasoft Technologies – Kochi, Kerala</h4>

            <ul className="career-list">
              <li>
                Resolved 15+ technical issues daily using CRM tools, ensuring
                high customer satisfaction.
              </li>
              <li>
                Provided software and web application support via email and
                phone with detailed documentation.
              </li>
              <li>
                Assisted in backend support operations including data
                validation, issue analysis, and defect resolution.
              </li>

              <li>Collaborated with development teams to identify, reproduce, and resolve bugs efficiently</li>
              <li>
                Worked in an Agile environment following SDLC practices.
              </li>
            </ul>
          </div>
        </motion.div>

     </div>
    </motion.section>
  );
}

export default Experience;