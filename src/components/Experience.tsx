import { profile as p } from "../data/profile";
import { Briefcase, Calendar, MapPin } from "lucide-react";
export function Experience() {
  return (
    <section id="experience">
      <h2>Professional Experience</h2>
      <div className="cards mt-[52px]">
        {p.experience.map(([role, company, date, place]) => (
          <article key={company}>
            <div className="row">
              <div>
                <h3>
                  <Briefcase />
                  {role}
                </h3>
                {company}
              </div>
              <div className="meta">
                <div>
                  <Calendar />
                  {date}
                </div>
                <div>
                  <MapPin />
                  {place}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

