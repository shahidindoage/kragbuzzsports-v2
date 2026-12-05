import { useId } from "react";
import { ArrowUpRight } from "lucide-react";
import type { TeamProfile } from "../../data/team";
import Eyebrow from "../ui/Eyebrow";
import MediaText from "../ui/MediaText";
import "./Profile.css";

type ProfileProps = {
  profile: TeamProfile;
  /** Puts the photo on the right, so neighbouring profiles alternate. */
  reverse: boolean;
};

/** One leader: photo beside the name, job title and biography. */
export default function Profile({ profile, reverse }: ProfileProps) {
  const titleId = useId();

  return (
    <article className="profile" aria-labelledby={titleId}>
      <MediaText
        image={profile.image}
        alt={`${profile.name}, ${profile.position.toLowerCase()}`}
        frame="square"
        align="start"
        reverse={reverse}
      >
        <Eyebrow>{profile.position}</Eyebrow>
        <h2 className="section-title profile__name" id={titleId}>
          {profile.name}
        </h2>

        {profile.intro?.map((paragraph) => (
          <p className="profile__text" key={paragraph}>
            {paragraph}
          </p>
        ))}

        {profile.sections.map((section) => (
          <div className="profile__section" key={section.heading}>
            <h3>{section.heading}</h3>
            {section.text ? <p className="profile__text">{section.text}</p> : null}
            {section.items ? (
              <ul>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}

        {profile.website ? (
          <a
            className="editorial-link profile__link"
            href={profile.website.href}
            target="_blank"
            rel="noreferrer"
          >
            {profile.website.label} <ArrowUpRight aria-hidden="true" />
          </a>
        ) : null}
      </MediaText>
    </article>
  );
}
