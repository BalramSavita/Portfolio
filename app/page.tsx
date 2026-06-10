import Navbar from "./component/Navbar";
import Hero from "./component/Hero";
import About from "./component/About";
import Education from "./component/Education";
import Skills from "./component/Skill";
import Experience from "./component/Experience";
import Projects from "./component/Projects";
import Stats from "./component/Stats";
import Contact from "./component/Contact";
import Footer from "./component/Footer";

export default function Home() {
  return (
    <main>

      <Navbar />

      <Hero />

      <About />

      <Education />

      <Skills />

      <Stats />

      <Experience />

      <Projects />

      <Contact />

      <Footer />

    </main>
  );
}