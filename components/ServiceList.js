import Link from "next/link";
import Reveal from "./Reveal";

// A list of numbered rows; hovering a row highlights it.
export default function ServiceList({ items }) {
  return (
    <div className="service-list">
      {items.map((service, i) => (
        <Reveal key={service.title} delay={i * 60}>
          <Link href="/contact" className="service-row">
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
