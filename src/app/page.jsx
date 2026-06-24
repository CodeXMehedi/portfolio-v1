import About from "@/components/home/About";
import Hero from "@/components/home/Hero";
import Skills from "@/components/home/Skills";
import Navbar from "@/components/shared/Navbar";
import Projects from "@/components/home/Projects"
import Services from "@/components/home/Services";
import Contact from "@/components/home/Contact";
import Footer from "@/components/shared/Footer";
import Education from "@/components/home/Education";


export default function Home() {
  return (
    <>
      <Navbar />

      <Hero></Hero>
      <About></About>
      <Skills></Skills>
      <Education></Education>
      <Projects></Projects>
      <Services></Services>
      <Contact></Contact>
      <Footer></Footer>
    </>
  );
}
