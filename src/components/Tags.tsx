import type { IconType } from "react-icons";
import { FaJava } from "react-icons/fa";
import {
  SiHtml5,
  SiCss,
  SiPython,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiRedux,
  SiBootstrap,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiVercel,
  SiCloudinary,
  SiGithub,
  SiPostman,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
const logos: Record<string, [IconType, string]> = {
  HTML: [SiHtml5, "#e34f26"],
  CSS: [SiCss, "#663399"],
  "Java (Entry-level)": [FaJava, "#e76f00"],
  "Python (Entry-level)": [SiPython, "#3776ab"],
  JavaScript: [SiJavascript, "#f7df1e"],
  TypeScript: [SiTypescript, "#3178c6"],
  "React.js": [SiReact, "#61dafb"],
  "React Native": [SiReact, "#61dafb"],
  Redux: [SiRedux, "#764abc"],
  Bootstrap: [SiBootstrap, "#7952b3"],
  "Tailwind CSS": [SiTailwindcss, "#06b6d4"],
  "Node.js": [SiNodedotjs, "#5fa04e"],
  "Express.js": [SiExpress, "currentColor"],
  MongoDB: [SiMongodb, "#47a248"],
  Vercel: [SiVercel, "currentColor"],
  Cloudinary: [SiCloudinary, "#3448c5"],
  GitHub: [SiGithub, "currentColor"],
  "VS Code": [VscVscode, "#007acc"],
  Postman: [SiPostman, "#ff6c37"],
};
export function Tags({ tools }: { tools: string }) {
  return (
    <div className="tags">
      {tools.split(", ").map((tool) => {
        const [Logo, color] = logos[tool] ?? [];
        return (
          <span key={tool}>
            {Logo && <Logo aria-hidden="true" color={color} />}
            {tool}
          </span>
        );
      })}
    </div>
  );
}
