import { Package, Palette, PenTool, RefreshCw, Shirt } from "lucide-react";
import storyImage from "../assets/about-kragbuzz-sports/story.jpg";
import different01 from "../assets/about-kragbuzz-sports/different-01.jpg";
import different02 from "../assets/about-kragbuzz-sports/different-02.jpg";
import different03 from "../assets/about-kragbuzz-sports/different-03.jpg";
import different04 from "../assets/about-kragbuzz-sports/different-04.jpg";
import different05 from "../assets/about-kragbuzz-sports/different-05.jpg";
import different06 from "../assets/about-kragbuzz-sports/different-06.jpg";
import type { Feature } from "../components/ui/FeatureGrid";

export const kragbuzzSportsStoryImage = storyImage;

export const kragbuzzSportsName =
  "Krag is an Afrikaans word which means power, strength or force. KragBuzz Sports is a brand registered under Cascades India.";

export const kragbuzzSportsIntro: string[] = [
  "At KragBuzz Sports, we specialise in cutting and sewing, and in the supply of unique, high-quality athletic sublimation garments and custom-made sports and corporate uniforms.",
  "Our team customises apparel to your requirements and offers the highest quality fabrics, embroidery and sublimation for all uniform types, as per your specifications.",
];

export const kragbuzzSportsIntroSecond: string[] = [
  "When you shake hands with us, you get access to a full range of services - including the opportunity to work with our graphic designers on a fully sublimated garment with unlimited colours, designs and logos.",
  "We also supply and print all types of sports clothing, from team kits and corporate attire down to the casual T-shirt and cap.",
];

export const kragbuzzSportsIntroThird =
  "Our comprehensive service offers a one-stop shop, so you can outfit your teams, coaches, officials and volunteers - and we also supply a full range of promotional products and sports merchandise.";

/** The highlights of kragbuzzsports.com/about-kragbuzz-sports, in that page's order. */
export const kragbuzzSportsHighlights: Feature[] = [
  {
    icon: Package,
    title: "A massive range",
    text: "A massive range of products and services available - from teamwear to promotional merchandise.",
  },
  {
    icon: Shirt,
    title: "Extensive apparel line",
    text: "An extensive product line of sports apparel to choose from, for every sport and every season.",
  },
  {
    icon: Palette,
    title: "In-house graphic artists",
    text: "Personalise your clothing with your own logo or school style, with unlimited colours and logos.",
  },
  {
    icon: PenTool,
    title: "Custom designing",
    text: "Custom designing and personalisation of uniforms, built to your exact specifications.",
  },
  {
    icon: RefreshCw,
    title: "Re-branding & revamping",
    text: "We re-brand and revamp your existing logo so it stands out from the rest.",
  },
];

export type Differentiator = {
  title: string;
  text: string;
  image: string;
  alt: string;
  /** Address the "Learn more" link opens. Placeholder "#" until the real pages exist. */
  href: string;
};

/** "How are we different?": the six reasons from the original page. */
export const kragbuzzSportsDifferences: Differentiator[] = [
  {
    title: "Ease of Communication",
    text: "Our clients appreciate the service-orientated attitude, the regular communication and the ease associated with placing their orders.",
    image: different01,
    alt: "Team members handling a custom sportswear order",
    href: "#",
  },
  {
    title: "Reasonable Pricing",
    text: "Our commitment is to produce the highest quality product at a price that cannot be beaten, with absolute superior service.",
    image: different02,
    alt: "Fabric rolls and garments in the KragBuzz workshop",
    href: "#",
  },
  {
    title: "Timely Delivery",
    text: "KragBuzz believes in maintaining long-term relationships with our clients, so we know the value of your time. That is why we always try to deliver on schedule.",
    image: different03,
    alt: "Finished sportswear being packed for delivery",
    href: "#",
  },
  {
    title: "Global Exposure",
    text: "From leagues in Europe to academies in the UK, our kits travel with the teams that wear them.",
    image: different04,
    alt: "A custom kit worn on the field",
    href: "#",
  },
  {
    title: "Customized Manufacturing",
    text: "Our commitment is to produce the highest quality product with a process built around your specification, from fabric to fit.",
    image: different05,
    alt: "A sublimation printer running a custom design",
    href: "#",
  },
  {
    title: "Best Quality",
    text: "Every garment is checked before it leaves the floor, so what reaches you is what you approved.",
    image: different06,
    alt: "A finished KragBuzz jersey",
    href: "#",
  },
];

export const kragbuzzSportsCta =
  "Outfit your team, your school or your company with sportswear made to your specification - fabrics, embroidery and sublimation all under one roof.";
