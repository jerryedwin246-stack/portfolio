import { site, aboutInfo, skills, process } from "../../data/site";
import PageIntro from "../../components/PageIntro";
import Reveal from "../../components/Reveal";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageIntro
        number="01"
        label="About"
        title={
          <>
            A developer who cares about <span className="hl">details.</span>
          </>
        }
        text="Clean code, thoughtful design and websites that are a pleasure to use."
      />

      <section className="section tight">
        <div className="container about-grid">
          <Reveal>
            <div className="photo-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/Designer.png"
                alt={`${site.name}'s profile picture`}
              />
              <span className="photo-badge">
                <i /> {site.availability}
              </span>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <p className="statement">
              Hey, I&apos;m {site.name}. I&apos;m a full stack web developer who
              loves turning ideas into clean, responsive and user-friendly
              digital experiences.
            </p>
            <p className="muted">
              I enjoy learning how websites work and creating modern designs
              that are simple, attractive and easy to use. My goal is to keep
              improving my skills and build useful digital projects.
            </p>

            <dl className="facts">
              {aboutInfo.map((item) => (
                <div className="fact" key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Toolbox</span>
            <h2 className="h2">
              Skills &amp; <span className="hl">technologies</span>
            </h2>
          </Reveal>

          <div className="skill-grid">
            {skills.map((skill, i) => (
              <Reveal key={skill.name} delay={(i % 3) * 80}>
                <div className="skill-chip">
                  <span>{skill.name}</span>
                  <span className="dots" aria-label={`${skill.level} out of 5`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <i key={n} className={n <= skill.level ? "on" : ""} />
                    ))}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Process</span>
            <h2 className="h2">
              How I <span className="hl">work</span>
            </h2>
          </Reveal>

          <div className="process-grid">
            {process.map((step, i) => (
              <Reveal key={step.title} delay={i * 80}>
                <div className="step">
                  <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
