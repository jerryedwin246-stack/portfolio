import Link from "next/link";
import { site, stats, marquee, services, projects } from "../data/site";
import TypeWriter from "../components/TypeWriter";
import Spotlight from "../components/Spotlight";
import SocialLinks from "../components/SocialLinks";
import CountUp from "../components/CountUp";
import Marquee from "../components/Marquee";
import Reveal from "../components/Reveal";
import ServiceList from "../components/ServiceList";
import ProjectRow from "../components/ProjectRow";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <Spotlight />
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="live-tag">
              <i /> {site.availability}
            </span>

            <h1 className="display">
              I build websites <span className="hl">people remember.</span>
            </h1>

            <p className="hero-role">
              Hi, I&apos;m {site.name} — <TypeWriter words={site.roles} />
            </p>

            <p className="hero-text">
              I design and build clean, modern and responsive websites with
              HTML, CSS, JavaScript, React and Next.js, turning ideas into
              digital experiences that look great and perform flawlessly.
            </p>

            <div className="hero-buttons">
              <Link href="/projects" className="btn btn-primary">
                See my work →
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Let&apos;s talk
              </Link>
            </div>

            <div className="connect">
              <span>FOLLOW</span>
              <SocialLinks />
            </div>
          </div>

          <div className="arch-wrap">
            <div className="arch-outline" />
            <div className="arch">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/diaamond.jpeg"
                alt={`${site.name}'s profile picture`}
              />
            </div>
            <span className="float-chip chip-1">⚛ React</span>
            <span className="float-chip chip-2">▲ Next.js</span>
            <span className="float-chip chip-3">{"{ }"} JavaScript</span>
          </div>
        </div>
      </section>

      <Marquee items={marquee} />

      {/* STATS */}
      <section className="stats-band">
        <div className="container stats">
          {stats.map((item) => (
            <div className="stat" key={item.label}>
              <strong>
                <CountUp value={item.value} suffix={item.suffix} />
              </strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">What I do</span>
                <h2 className="h2">
                  Websites built to <span className="hl">stand out</span>
                </h2>
              </div>
              <Link href="/services" className="link-arrow">
                All services →
              </Link>
            </div>
          </Reveal>

          <ServiceList items={services.slice(0, 4)} />
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Selected work</span>
                <h2 className="h2">
                  Recent <span className="hl">projects</span>
                </h2>
              </div>
              <Link href="/projects" className="link-arrow">
                All projects →
              </Link>
            </div>
          </Reveal>

          {projects.slice(0, 2).map((project, i) => (
            <ProjectRow key={project.title} project={project} index={i} />
          ))}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="cta-big">
              <span className="eyebrow">Got an idea?</span>
              <h2>
                Let&apos;s turn it into a <span className="hl">website.</span>
              </h2>
              <p>Tell me about your project and I will get back to you quickly.</p>
              <Link href="/contact" className="btn btn-primary">
                Request a Website →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
