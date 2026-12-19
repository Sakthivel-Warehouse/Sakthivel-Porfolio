import { useState } from "react";
import { profile as p } from "../data/profile";
import { Sun, Moon, Menu } from "lucide-react";
export function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(document.body.classList.contains("dark"));
  function toggle() {
    document.body.classList.toggle("dark", !dark);
    setDark(!dark);
    localStorage.theme = dark ? "light" : "dark";
  }
  return (
    <header>
      <div className="bar">
        <a
          href="#home"
          className="flex flex-col gap-0.5 leading-tight"
          onClick={() => setOpen(false)}
        >
          {p.name}
          <small className="text-xs tracking-normal">Software Developer</small>
        </a>
        <nav className={open ? "open" : ""}>
          {["Home", "Skills", "Experience", "Projects", "Contact"].map(
            (label) => (
              <a
                key={label}
                href={"#" + label.toLowerCase()}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ),
          )}
        </nav>
        <button
          id="theme"
          aria-label="Toggle dark mode"
          aria-pressed={dark}
          onClick={toggle}
        >
          {dark ? <Moon /> : <Sun />}
        </button>
        <button
          id="menu"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Menu />
        </button>
      </div>
    </header>
  );
}
