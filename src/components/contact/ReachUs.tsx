import { Mail, MapPin, Phone } from "lucide-react";
import { contactAddress, contactEmails, contactPhones } from "../../data/contact";
import { site } from "../../data/site";
import Container from "../ui/Container";
import FeatureGrid, { type Feature } from "../ui/FeatureGrid";
import SectionHeading from "../ui/SectionHeading";
import "./ReachUs.css";

/** "Reach Us" from the original page: the address, the phone numbers and the email addresses. */
export default function ReachUs() {
  const features: Feature[] = [
    {
      icon: MapPin,
      title: "Find us",
      text: (
        <>
          <p>
            <strong>{contactAddress.company}</strong>
            <br />
            {contactAddress.street}
            <br />
            {contactAddress.area}
            <br />
            {contactAddress.city}
          </p>
          <a href={site.addressHref} target="_blank" rel="noreferrer">
            Get directions
          </a>
        </>
      ),
    },
    {
      icon: Phone,
      title: "Phone",
      text: (
        <ul>
          {contactPhones.map((phone) => (
            <li key={phone}>
              <a href={`tel:${phone.replace(/\s+/g, "")}`}>{phone}</a>
            </li>
          ))}
        </ul>
      ),
    },
    {
      icon: Mail,
      title: "Email",
      text: (
        <ul>
          {contactEmails.map((email) => (
            <li key={email}>
              <a href={`mailto:${email}`}>{email}</a>
            </li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <section className="reach-us section-pad" aria-label="Reach us">
      <Container>
        <SectionHeading
          className="reach-us__intro"
          eyebrow="Reach us"
          title="Three ways"
          accent="to reach us."
        >
          Call, write or visit - the team at KragBuzz is happy to help with orders, partnerships
          and everything in between.
        </SectionHeading>

        <FeatureGrid features={features} />
      </Container>
    </section>
  );
}
