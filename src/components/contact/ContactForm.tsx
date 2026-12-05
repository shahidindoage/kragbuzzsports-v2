import { useId, useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { site } from "../../data/site";
import Button from "../ui/Button";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import "./ContactForm.css";

type Message = {
  name: string;
  email: string;
  text: string;
};

/** "Get In Touch": sending opens the visitor's email app with the message ready to go. */
export default function ContactForm() {
  const titleId = useId();
  const [sent, setSent] = useState<Message | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const message: Message = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      text: String(data.get("message") ?? "").trim(),
    };
    const subject = `Website enquiry from ${message.name || "a visitor"}`;
    const body = `Name: ${message.name}\nEmail: ${message.email}\n\n${message.text}`;

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(message);
  };

  return (
    <section className="contact-form-section section-pad" aria-labelledby={titleId}>
      <Container className="contact-form-section__inner">
        <div>
          <Eyebrow>Get in touch</Eyebrow>
          <h2 className="section-title" id={titleId}>
            Send us
            <br />
            <span>a message.</span>
          </h2>
          <p className="contact-form-section__lead">
            Questions about orders, custom team kits or partnerships? Fill in the form and the
            right person will get back to you.
          </p>
        </div>

        {sent ? (
          <div className="contact-form contact-form--sent" role="status">
            <span className="contact-form__done">
              <Check aria-hidden="true" />
            </span>
            <h3>Thank you{sent.name ? `, ${sent.name.split(" ")[0]}` : ""}.</h3>
            <p>
              Your email app should now be open with your message ready to send. If nothing
              happened, write to us directly at <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
            <Button variant="outline" onClick={() => setSent(null)}>
              Send another message
            </Button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form__field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Your name"
                autoComplete="name"
                required
              />
            </div>

            <div className="contact-form__field">
              <label htmlFor="contact-email-address">Email Address</label>
              <input
                id="contact-email-address"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>

            <div className="contact-form__field contact-form__field--full">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" rows={6} required />
            </div>

            <p className="contact-form__note">
              Pressing send opens your email app, where you can review the message before it goes.
            </p>

            <Button type="submit" size="lg" className="contact-form__submit">
              Send Message <ArrowUpRight aria-hidden="true" />
            </Button>
          </form>
        )}
      </Container>
    </section>
  );
}
