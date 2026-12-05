import { useId } from "react";
import { services, servicesIntro, type Service } from "../../data/sportsManagement";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import MediaText from "../ui/MediaText";
import SectionHeading from "../ui/SectionHeading";
import "./Services.css";

type ServiceRowProps = {
  service: Service;
  index: number;
};

/** One service: a photo beside its name and what it covers. */
function ServiceRow({ service, index }: ServiceRowProps) {
  const titleId = useId();

  return (
    <article className="service" aria-labelledby={titleId}>
      <MediaText
        image={service.image}
        alt={service.alt}
        frame="landscape"
        reverse={index % 2 === 1}
      >
        <Eyebrow>{String(index + 1).padStart(2, "0")}</Eyebrow>
        <h3 className="service__title" id={titleId}>
          {service.title}
        </h3>
        {service.items ? (
          <ul className="dash-list">
            {service.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
        {service.paragraphs ? (
          <div className="rich-text">
            {service.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ) : null}
      </MediaText>
    </article>
  );
}

/** "Services": the six things the sports management group does. */
export default function Services() {
  return (
    <section className="management-services section-pad" aria-label="Services">
      <Container>
        <SectionHeading
          className="management-services__intro"
          eyebrow="For athletes, brands and events"
          title="Our"
          accent="services."
        >
          {servicesIntro}
        </SectionHeading>

        {services.map((service, index) => (
          <ServiceRow key={service.title} service={service} index={index} />
        ))}
      </Container>
    </section>
  );
}
