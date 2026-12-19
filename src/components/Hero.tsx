import { profile as p } from "../data/profile";
import { MapPin, Instagram, Linkedin, Mail, ArrowDown } from "lucide-react";
const mail = "mailto:" + p.email;
export function Hero() {
  return (
    <div id="home">
      <div className="hero">
        <div className="copy">
          <div className="badge">
            <MapPin />
            {p.location}
          </div>
          <h1>
            Hello, I'm
            <br />
            <span>{p.name}</span>
          </h1>
          <div className="lead">
            {p.headline} <strong>{p.highlight}</strong> {p.suffix}
          </div>
          <p>{p.bio}</p>
          <div className="actions">
            <a href="#projects" className="btn primary">
              View My Work
            </a>
            <a className="btn" href="#contact">
              Contact Me
            </a>
          </div>
          <div className="social">
            <a className="btn" href={p.instagram} aria-label="Instagram">
              <Instagram />
            </a>
            <a
              className="btn"
              href={p.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin />
            </a>
            <a className="btn" href={mail} aria-label="Email">
              <Mail />
            </a>
          </div>
        </div>
        <div className="portrait">
          <div className="circle">
            <img src={p.photo} alt={p.name} />
          </div>
        </div>
        <a className="scroll" href="#skills">
          Scroll to explore
          <ArrowDown />
        </a>
      </div>
    </div>
  );
}
