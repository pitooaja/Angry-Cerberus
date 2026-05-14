import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Members from "./components/Members";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050509] text-[#f5f1ea]">
      <div className="fixed inset-0 z-0 bg-[radial-gradient(circle_at_18%_12%,rgba(34,211,238,0.10),transparent_28%),radial-gradient(circle_at_82%_8%,rgba(220,38,38,0.14),transparent_30%),linear-gradient(180deg,#050509_0%,#101014_44%,#050509_100%)]" />
      <div className="cerberus-grid fixed inset-0 z-0 opacity-35" />
      <div className="ember-noise fixed inset-0 z-0 opacity-[0.08]" />

      <Navbar />
      <Hero />
      <About />
      <Members />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
