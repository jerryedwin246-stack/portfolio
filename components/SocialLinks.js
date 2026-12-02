import { socials } from "../data/site";
import { Icon } from "./Icons";

export default function SocialLinks() {
  return (
    <div className="socials">
      {socials.map((s) => (
        <a
          key={s.name}
          href={s.href}
          aria-label={s.name}
          title={s.name}
          {...(s.href.startsWith("http")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          <Icon name={s.icon} />
        </a>
      ))}
    </div>
  );
}
