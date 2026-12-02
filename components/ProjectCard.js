export default function ProjectCard({ project }) {
  const live = project.href && project.href !== "#";

  return (
    <article className="project-card">
      {project.image ? (
        <div className="project-image has-screenshot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={project.imageAlt || project.title}
            loading="lazy"
          />
        </div>
      ) : (
        <div className="project-image">{project.emoji}</div>
      )}

      <div className="project-info">
        <div className="tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>

        {live ? (
          <a
            href={project.href}
            className="btn btn-primary btn-small"
            target="_blank"
            rel="noopener noreferrer"
          >
            Live Demo ↗
          </a>
        ) : (
          <span className="btn btn-ghost btn-small is-disabled">Coming soon</span>
        )}
      </div>
    </article>
  );
}
