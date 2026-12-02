import { projects } from "../../data/site";
import PageIntro from "../../components/PageIntro";
import ProjectRow from "../../components/ProjectRow";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <>
      <PageIntro
        number="04"
        label="Projects"
        title={
          <>
            Things I&apos;ve <span className="hl">built</span>
          </>
        }
        text="A selection of websites and interfaces I have designed and developed."
      />

      <section className="section tight">
        <div className="container">
          {projects.map((project, i) => (
            <ProjectRow key={project.title} project={project} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
