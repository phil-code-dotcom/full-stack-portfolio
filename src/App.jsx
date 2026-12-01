import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Next } from "./components/Next";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  return (
    <>
      <Nav />
      <main id="main-content" className="pt-16">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Next />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;