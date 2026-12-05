import { site, socialLinks, utilityLinks } from "../../data/site";
import Container from "../ui/Container";
import "./UtilityBar.css";

/** Slim bar above the header: social profiles, shop links and phone number. */
export default function UtilityBar() {
  return (
    <div className="utility-bar">
      <Container className="utility-bar__inner">
        <div className="utility-bar__socials" aria-label="KragBuzz social media">
          {socialLinks.map(({ name, href, icon: Icon }) => (
            <a key={name} href={href} aria-label={name}>
              <Icon aria-hidden="true" />
            </a>
          ))}
        </div>

        <div className="utility-bar__actions">
          {utilityLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
          <a href={site.phoneHref}>Call : {site.phone}</a>
        </div>
      </Container>
    </div>
  );
}
