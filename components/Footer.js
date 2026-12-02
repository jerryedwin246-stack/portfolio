import Link from "next/link";
import { site, navLinks } from "../data/site";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <Link href="/contact" className="footer-cta">
          <small>Have a project in mind?</small>
          <span>
            Let&apos;s work together <em>↗</em>
          </span>
        </Link>

        <div className="footer-bottom">
          <Link href="/" className="brand">
            <span className="brand-name">
              {site.brand}
              <i>.</i>
            </span>
          </Link>

          <nav className="footer-nav">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>

          <SocialLinks />
        </div>

        <p className="copyright">
          © {new Date().getFullYear()} {site.ownerName}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
