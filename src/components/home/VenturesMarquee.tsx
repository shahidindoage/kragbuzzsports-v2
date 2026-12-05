import { ventures } from "../../data/home";
import "./VenturesMarquee.css";

/** The logos are rendered twice so the marquee can loop seamlessly. */
const MARQUEE_GROUPS = [0, 1] as const;

export default function VenturesMarquee() {
  return (
    <section
      className="group-ventures"
      aria-label="Beyond the field - KragBuzz group ventures"
    >
      <div className="venture-marquee">
        <div className="venture-marquee__track">
          {MARQUEE_GROUPS.map((group) => (
            <div
              className="venture-marquee__group"
              key={group}
              aria-hidden={group === 1 ? true : undefined}
            >
              {ventures.map((venture) => {
                const logo = (
                  <span className="venture-mark__image">
                    <img src={venture.image} alt={venture.name} loading="lazy" />
                  </span>
                );

                return venture.href ? (
                  <a
                    className="venture-mark"
                    href={venture.href}
                    key={venture.name}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={group === 1 ? -1 : undefined}
                  >
                    {logo}
                  </a>
                ) : (
                  <div className="venture-mark" key={venture.name}>
                    {logo}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
