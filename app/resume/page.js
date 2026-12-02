import { education, experience } from "../../data/site";
import PageIntro from "../../components/PageIntro";
import Reveal from "../../components/Reveal";

export const metadata = { title: "Resume" };

function Block({ title, items }) {
  return (
    <div className="resume-block">
      <Reveal>
        <h2 className="h3">{title}</h2>
      </Reveal>
      {items.map((item) => (
        <Reveal key={item.title}>
          <div className="resume-row">
            <span className="resume-period">{item.period}</span>
            <div>
              <h4>{item.title}</h4>
              <small>{item.place}</small>
              <p>{item.text}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export default function ResumePage() {
  return (
    <>
      <PageIntro
        number="02"
        label="Resume"
        title={
          <>
            My <span className="hl">journey</span> so far
          </>
        }
        text="A summary of my experience, education and the skills I bring to every project."
      />

      <section className="section tight">
        <div className="container">
          <Block title="Experience" items={experience} />
          <Block title="Education" items={education} />
        </div>
      </section>
    </>
  );
}
