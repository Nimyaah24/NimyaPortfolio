import { useEffect, useState } from "react";
import { motion } from "framer-motion";


function Navbar() {

    const [active,setActive] =
useState("home");

useEffect(()=>{

const sections =
document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

sections.forEach(section=>{

const top =
window.scrollY;

const offset =
section.offsetTop-150;

const height =
section.offsetHeight;

if(
top>=offset &&
top<offset+height
){
setActive(section.id);
}

})

})

},[])

  return (
    <nav className="navbar">
      <motion.div
className="logo"
initial={{x:-50,opacity:0}}
animate={{x:0,opacity:1}}
transition={{duration:0.8}}
>
        <span style={{cursor:"pointer"}}>NKJ</span>
        <small>Nimya K J</small>
        </motion.div>

<motion.ul
initial={{y:-20,opacity:0}}
animate={{y:0,opacity:1}}
transition={{delay:0.4,duration:0.8}}
>

<li>
<a
className={
active==="home"
?"active":""
}
href="#home"
>
Home
</a>
</li>

<li>
<a
className={
active==="about"
?"active":""
}
href="#about"
>
About
</a>
</li>

<li>
<a
className={
active==="skills"
?"active":""
}
href="#skills"
>
Skills
</a>
</li>

<li>
<a
className={
active==="projects"
?"active":""
}
href="#projects"
>
Projects
</a>
</li>

<li>
<a
className={
active==="experience"
?"active":""
}
href="#experience"
>
Experience
</a>
</li>


<li>
<a
className={
active==="resume"
?"active":""
}
href="#resume"
>
Resume
</a>
</li>


<li>
<a
className={
active==="contact"
?"active":""
}
href="#contact"
>
Contact
</a>
</li>

</motion.ul>
    </nav>
  );
}

export default Navbar;