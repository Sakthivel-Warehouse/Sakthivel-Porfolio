import { profile as p } from "./data/profile";
import { useScrollTheme } from "./hooks/useScrollTheme";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
export function App() {
  useScrollTheme();
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <footer>
        {p.name}
        <p>{p.footer}</p>
        <small>
          © {new Date().getFullYear()} {p.name}. All rights reserved.
        </small>
      </footer>
    </>
  );
}
