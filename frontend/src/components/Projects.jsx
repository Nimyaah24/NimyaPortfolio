import { FaExternalLinkAlt } from "react-icons/fa";
import { motion } from "framer-motion";


function Projects(){

const projects = [
  {
    title:"Smart CRM System",
    description:
      "A comprehensive customer relationship management system built to streamline business operations and client interactions.",

    features:[
      "Contact management",
      "Sales pipeline tracking",
      "Analytics dashboard"
    ],

    tech:[
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js"
    ],
      link:"https://your-crm-project.vercel.app"
  },

  {
    title:"Hospital Management System",

    description:
      "Full-stack hospital management solution for efficient healthcare operations and patient care coordination.",

    features:[
      "Patient records management",
      "Appointment scheduling",
      "Staff management"
    ],

    tech:[
      "Angular.js",
      "React.js",
      "Node.js",
      "MongoDB"
    ],
      link:"https://your-crm-project.vercel.app"
  },

  {
    title:"Student Progress Report",

    description:
      "Academic tracking system enabling educators and parents to monitor student performance in real time.",

    features:[
      "Grade tracking",
      "Progress reports",
      "Parent portal"
    ],

    tech:[
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js"
    ],
      link:"https://your-crm-project.vercel.app"
  },

  {
    title:"Weather Application",

    description:
      "Real-time weather application delivering accurate forecasts with a clean, intuitive interface.",

    features:[
      "Location-based weather",
      "5-day forecast",
      "Responsive design"
    ],

    tech:[
      "React.js",
      "Weather API",
      "CSS3"
    ],
      link:"https://your-crm-project.vercel.app"
  },
  {
  title:"Calculator App",

  description:
  "Responsive calculator built using HTML, CSS, JavaScript and Bootstrap.",

  features:[
    "Arithmetic operations",
    "Responsive UI",
    "Bootstrap design"
  ],

  tech:[
    "HTML5",
    "CSS3",
    "JavaScript",
    "Bootstrap"
  ],

  link:"YOUR_LINK"
},

{
  title:"Country Search App",

  description:
  "Country search application integrated with API for real-time country information.",

  features:[
    "API Integration",
    "Country Search",
    "Responsive UI"
  ],

  tech:[
    "HTML",
    "CSS",
    "Bootstrap",
    "JavaScript"
  ],

  link:"YOUR_LINK"
},
{
  title:"Form Validation App",

  description:
  "Client-side validation system for user forms with instant feedback.",

  features:[
    "Email Validation",
    "Password Validation",
    "Real-time Feedback"
  ],

  tech:[
    "HTML",
    "CSS",
    "JavaScript"
  ],

  link:"YOUR_LINK"
},
{
  title:"Parallax Website",

  description:
  "Modern responsive website featuring smooth parallax scrolling effects.",

  features:[
    "Parallax Effects",
    "Responsive Layout",
    "Modern Design"
  ],

  tech:[
    "HTML5",
    "CSS3",
    "Bootstrap5",
    "JavaScript"
  ],

  link:"YOUR_LINK"
},

{
  title:"EasyGo Website",

  description:
  "Responsive website clone built with modern frontend technologies.",

  features:[
    "Responsive Design",
    "Bootstrap Components",
    "Clean UI"
  ],

  tech:[
    "HTML5",
    "CSS3",
    "Bootstrap"
  ],

  link:"YOUR_LINK"
}


  
];

return(

<motion.section
  className="projects"
  id="projects"
  initial={{ opacity: 0, y: 70 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: false }}
>

<h4>MY WORK</h4>

<h2 >
Projects
</h2>



<div className="project-grid">

{projects.map((project,index)=>(

<motion.div
  className="modern-card"
  key={index}
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{
    duration: 0.6,
    delay: index * 0.15,
  }}
  viewport={{ once: false }}
>

<h3>{project.title}</h3>

<p className="project-desc">
 {project.description}
</p>

<ul className="feature-list">

{project.features.map((item,i)=>(
<li key={i}>{item}</li>
))}

</ul>

<div className="tech-stack">

{project.tech.map((tech,i)=>(
<span key={i}>{tech}</span>
))}

</div>

<div className="project-actions">

<a
  href={project.link}
  target="_blank"
  rel="noreferrer"
  className="view-btn"
> <FaExternalLinkAlt />
    View  
   
    
  </a>

</div>

</motion.div>

))}

</div>

</motion.section>

)

}

export default Projects