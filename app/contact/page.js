import { site } from "../../data/site";
import PageIntro from "../../components/PageIntro";
import Reveal from "../../components/Reveal";
import SocialLinks from "../../components/SocialLinks";
import ContactForm from "../../components/ContactForm";

const FORM_ENDPOINT = "https://formspree.io/f/xnpdeezd";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageIntro
        number="05"
        label="Contact"
        title={
          <>
            Let&apos;s build something <span className="hl">great.</span>
          </>
        }
        text="Tell me about your project. I read every message and reply quickly."
      />

      <section className="section tight">
        <div className="container contact-layout">
          <Reveal>
            <div className="contact-links">
              <a href={`mailto:${site.email}`} className="contact-link">
                <small>Email</small>
                <span>{site.email}</span>
              </a>
              <a href={`tel:${site.phone}`} className="contact-link">
                <small>Phone</small>
                <span>{site.phone}</span>
              </a>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <small>WhatsApp</small>
                <span>Chat with me ↗</span>
              </a>

              <div className="connect">
                <span>FOLLOW</span>
                <SocialLinks />
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="panel">
              <h2 className="h3">Request a Website</h2>
              <p className="muted form-intro">
                Fill in the details below to tell me what you need.
              </p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
