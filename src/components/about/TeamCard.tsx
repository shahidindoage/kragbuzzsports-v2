import type { Manager } from "../../data/about";
import BrandSocials from "../what-we-do/BrandSocials";
import "./TeamCard.css";

type TeamCardProps = {
  member: Manager;
};

/** One leader: portrait, name, position and social profiles. */
export default function TeamCard({ member }: TeamCardProps) {
  return (
    <li className="team-card">
      <div className="team-card__photo">
        <img
          src={member.image}
          alt={`${member.name}, ${member.position.toLowerCase()}`}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="team-card__body">
        <h3 className="team-card__name">{member.name}</h3>
        <p className="team-card__role">{member.position}</p>
        <BrandSocials socials={member.socials} label={member.name} />
      </div>
    </li>
  );
}
