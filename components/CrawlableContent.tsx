import { profile } from "@/config/profile";

/**
 * Always present in the initial HTML so crawlers can read experience and
 * projects even when interactive tabs only mount one panel at a time.
 * Visually hidden; mirrors on-page content (not keyword stuffing).
 */
export default function CrawlableContent() {
  return (
    <div className="sr-only">
      <h2>Experience</h2>
      {profile.experience.map((exp) => (
        <article key={`${exp.company_name}-${exp.start_data}`}>
          <h3>
            {exp.role} at {exp.company_name}
          </h3>
          <p>
            {exp.start_data} - {exp.end_date}
          </p>
          <ul>
            {exp.summary.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      ))}

      <h2>Projects</h2>
      {profile.projects.map((project) => (
        <article key={project.name}>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          {project.link && <a href={project.link}>{project.link}</a>}
          {project.git && <a href={project.git}>{project.git}</a>}
          <p>{project.technologies.join(", ")}</p>
        </article>
      ))}
    </div>
  );
}
