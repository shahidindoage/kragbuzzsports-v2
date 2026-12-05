import type { ReactNode } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import kragbuzzMark from "../../assets/brand/kragbuzz-mark.png";
import { brandLinks, footerSocialLinks, quickLinks, site } from "../../data/site";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import NavLink from "../ui/NavLink";
import "./SiteFooter.css";

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="contact-hub__column">
      <h3>{title}</h3>
      {children}
    </div>
  );
}

/** Contact footer: enquiry form, quick links, brands and contact details. */
export default function SiteFooter() {
  return (
    <footer className="contact-hub" id="contact" aria-labelledby="contact-title">
      <Container className="contact-hub__inner">
        <div className="contact-hub__main">
          <div className="contact-hub__intro">
            <Eyebrow>Start a conversation</Eyebrow>
            <h2 className="contact-hub__title" id="contact-title">
              Let’s make
              <br />
              <span>what’s next.</span>
            </h2>
            <p className="contact-hub__lead">
              For KragBuzz, its brands and ventures - tell us what you’re building and we’ll help
              you take it forward.
            </p>
            <form
              className="contact-hub__form"
              action={`mailto:${site.email}?subject=KragBuzz%20enquiry`}
              method="post"
              encType="text/plain"
            >
              <label className="sr-only" htmlFor="contact-email">
                Email address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="Enter your email address"
                required
              />
              <button type="submit">
                Write to us <ArrowUpRight aria-hidden="true" />
              </button>
            </form>
            <div className="contact-hub__meta">
              <p>© 2026 KragBuzz Sports. All rights reserved.</p>
              <div>
                <a href="#top">Back to top</a>
                <a href={`mailto:${site.email}`}>Email us</a>
              </div>
            </div>
          </div>

          <div className="contact-hub__divider" aria-hidden="true">
            <span>
              <img src={kragbuzzMark} alt="" width={20} />
            </span>
          </div>

          <div className="contact-hub__details">
            <FooterColumn title="Quick links">
              {quickLinks.map((link) => (
                <NavLink key={link.label} href={link.href}>
                  {link.label}
                </NavLink>
              ))}
            </FooterColumn>

            <FooterColumn title="Our brands">
              {brandLinks.map((link) => (
                <NavLink key={link.label} href={link.href}>
                  {link.label}
                </NavLink>
              ))}
            </FooterColumn>

            <div className="contact-hub__column">
              <h3>Direct contact</h3>
              <a
                className="contact-hub__contact"
                href={site.addressHref}
                target="_blank"
                rel="noreferrer"
              >
                <MapPin aria-hidden="true" />
                <span>{site.address}</span>
              </a>
              <a className="contact-hub__contact" href={site.phoneHref}>
                <Phone aria-hidden="true" />
                <span>{site.phone}</span>
              </a>
              <a className="contact-hub__contact" href={`mailto:${site.email}`}>
                <Mail aria-hidden="true" />
                <span>{site.email}</span>
              </a>
              <h3>Follow us</h3>
              <div className="contact-hub__socials">
                {footerSocialLinks.map(({ name, href, icon: Icon }) => (
                  <a key={name} href={href} aria-label={`KragBuzz on ${name}`}>
                    <Icon aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
      <div className="contact-hub__watermark" aria-hidden="true">
        KRAGBUZZ
      </div>
    </footer>
  );
}
