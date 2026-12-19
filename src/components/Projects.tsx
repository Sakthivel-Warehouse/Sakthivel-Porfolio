import { profile as p } from "../data/profile";
import { Github, ExternalLink } from "lucide-react";
import { Tags } from "./Tags";
export function Projects() {
  return (
    <section id="projects">
      <h2>Featured Projects</h2>
      <div className="cards mt-[52px]">
        {p.projects.map((project) => (
          <article key={project.title}>
            <div className="cover">
              <img
                className="object-top"
                src={project.image}
                alt={project.title + " homepage"}
              />
            </div>
            <div className="details">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <Tags tools={project.tools} />
              <div className="links">
                {project.code && (
                  <a
                    className="btn"
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={project.title + " code on GitHub"}
                  >
                    <Github />
                    Code
                  </a>
                )}
                <a className="btn primary" href={project.demo}>
                  <ExternalLink />
                  Demo
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
