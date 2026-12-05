import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { heroSlides } from "../../data/home";
import { cn } from "../../lib/cn";
import Button from "../ui/Button";
import Container from "../ui/Container";
import "./Hero.css";

const SLIDE_INTERVAL_MS = 6000;

/** Full-width auto-rotating slideshow. Pauses while hovered or focused. */
export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  // The timer restarts on every slide change, so each slide gets a full interval.
  useEffect(() => {
    if (paused) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [activeSlide, paused]);

  const slide = heroSlides[activeSlide];

  return (
    <section
      className="hero"
      aria-labelledby="hero-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="hero__image" aria-hidden="true">
        {heroSlides.map((item, index) => (
          <picture key={item.image} className={index === activeSlide ? "is-active" : undefined}>
            <source media="(max-width: 850px)" srcSet={item.mobileImage} />
            <img
              src={item.image}
              alt=""
              fetchPriority={index === 0 ? "high" : "low"}
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
            />
          </picture>
        ))}
      </div>

      <Container className="hero__inner">
        <div className="hero__copy">
          <h1 id="hero-title" className="hero__title">
            {slide.title} <em>{slide.accent}</em>
          </h1>
          <p className="hero__description">{slide.description}</p>

          <div className="hero__actions">
            <Button href="#brands" size="lg" className="hero__cta">
              Explore the portfolio <ArrowRight aria-hidden="true" />
            </Button>
          </div>

          <div className="hero__pager" role="group" aria-label="Hero slides">
            {heroSlides.map((item, index) => (
              <button
                key={item.image}
                type="button"
                className={cn("hero__pager-dot", index === activeSlide && "is-active")}
                aria-label={`Show slide ${index + 1}: ${item.label}`}
                aria-current={index === activeSlide ? "true" : undefined}
                onClick={() => setActiveSlide(index)}
              />
            ))}
          </div>
        </div>

        <div className="hero__caption">
          <span className="hero__caption-index">25+</span>
          <span>
            years of building
            <br />
            ambitious ideas
          </span>
        </div>
      </Container>

      <div className="hero__edge-label" aria-hidden="true">
        KRAGBUZZ · INDIA
      </div>
    </section>
  );
}
