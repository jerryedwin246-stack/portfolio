import Link from "next/link";
import { services } from "../../data/site";
import PageIntro from "../../components/PageIntro";
import Reveal from "../../components/Reveal";
import ServiceList from "../../components/ServiceList";

export const metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        number="03"
        label="Services"
        title={
          <>
            How I can <span className="hl">help</span> you
          </>
        }
        text="From a first idea to a finished, fast and responsive website. Click any service to get started."
      />

      <section className="section tight">
        <div className="container">
          <ServiceList items={services} />

          <Reveal>
            <div className="center">
              <Link href="/contact" className="btn btn-primary">
                Start a project →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
