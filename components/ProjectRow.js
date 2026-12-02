import Reveal from "./Reveal";

// A big showcase row: screenshot in a browser frame next to the details.
export default function ProjectRow({ project, index }) {
  const live = project.href && project.href !== "#";
  const flip = index % 2 === 1;

  return (
    <Reveal>
      <article className={`project-row ${flip ? "flip" : ""}`}>
        <div className="project-media">
          <div className="browser">
            <div className="browser-bar">
              <span />
              <span />
              <span />
            </div>
            {project.image ? (
              <div className="browser-body">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.imageAlt || project.title}
                  loading="lazy"
                />
              </div>
            ) : (
              <div className="browser-body placeholder">{project.emoji}</div>
            )}
          </div>
        </div>

        <div className="project-copy">
          <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
          <h3>{project.title}</h3>
          <div className="tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <p>{project.description}</p>

          {live ? (
            <a
              href={project.href}
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Live Project ↗
            </a>
          ) : (
            <span className="btn btn-outline is-disabled">Coming soon</span>
          )}
        </div>
      </article>
    </Reveal>
  );
}
