import { Facebook, Instagram, Linkedin, X, type LucideIcon } from "lucide-react";
import type { SocialProfiles } from "../../data/whatWeDo";
import { cn } from "../../lib/cn";
import "./BrandSocials.css";

const networks: { name: string; key: keyof SocialProfiles; icon: LucideIcon }[] = [
  { name: "Facebook", key: "facebook", icon: Facebook },
  { name: "X", key: "x", icon: X },
  { name: "LinkedIn", key: "linkedin", icon: Linkedin },
  { name: "Instagram", key: "instagram", icon: Instagram },
];

type BrandSocialsProps = {
  /** Only the networks that are listed are shown. */
  socials: Partial<SocialProfiles>;
  /** Brand name used for the accessible link labels. */
  label: string;
  className?: string;
};

/** The social profiles of a brand as icon buttons. External profiles open in a new tab. */
export default function BrandSocials({ socials, label, className }: BrandSocialsProps) {
  return (
    <ul className={cn("brand-socials", className)}>
      {networks.map(({ name, key, icon: Icon }) => {
        const href = socials[key];
        if (!href) return null;

        const isExternal = href.startsWith("http");

        return (
          <li key={key}>
            <a
              href={href}
              aria-label={`${label} on ${name}`}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noreferrer" : undefined}
            >
              <Icon aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
