import { profile as p } from "../data/profile";
import { Tags } from "./Tags";
import {
  Code,
  Globe,
  Settings,
  Database,
  Cloud,
  TestTube,
  type LucideIcon,
} from "lucide-react";
const icons: Record<string, LucideIcon> = {
  code: Code,
  globe: Globe,
  settings: Settings,
  database: Database,
  cloud: Cloud,
  "test-tube": TestTube,
};
export function Skills() {
  return (
    <section id="skills">
      <h2>Technical Skills</h2>
      <p className="intro">{p.skillsIntro}</p>
      <div className="cards">
        {p.skills.map(([key, title, tools]) => {
          const Icon = icons[key];
          return (
            <article key={title}>
              <h3>
                <Icon />
                {title}
              </h3>
              <Tags tools={tools} />
            </article>
          );
        })}
      </div>
    </section>
  );
}
