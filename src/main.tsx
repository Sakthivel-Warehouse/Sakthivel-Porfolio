import { createRoot } from "react-dom/client";
import { profile as p } from "./data/profile";
import { App } from "./App";
import "./index.css";
document.title = p.name + " | Portfolio";
document.body.classList.toggle("dark", localStorage.theme === "dark");
createRoot(document.getElementById("app")!).render(<App />);
