import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import "./index.css";
import Projects from "./components/Projects";
import Experience from "./Components/Experience";
import Resume from "./components/Resume";
import Contact from "./Components/Contact";
import Footer from "./components/Footer";





function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects/>
    <Experience/>
    <Resume/>
    <Contact/>
    <Footer/>
    </>
  );
}

export default App;