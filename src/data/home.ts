import hero1 from "../assets/hero/hero-1.png";
import hero1Mobile from "../assets/hero/hero-1-mobile.png";
import hero2 from "../assets/hero/hero-2.png";
import hero2Mobile from "../assets/hero/hero-2-mobile.png";
import hero3 from "../assets/hero/hero-3.png";
import hero3Mobile from "../assets/hero/hero-3-mobile.png";
import hero4 from "../assets/hero/hero-4.png";
import hero4Mobile from "../assets/hero/hero-4-mobile.png";
import kragbuzz from "../assets/portfolio/kragbuzz.png";
import kragbuzzRetail from "../assets/portfolio/kragbuzz-retail.png";
import sportzOclock from "../assets/portfolio/sportz-oclock.png";
import arjunGupta from "../assets/portfolio/arjun-gupta.png";
import athleticoRoyaal from "../assets/portfolio/athletico-royaal.png";
import fansLogo from "../assets/ventures/ap-fans-logo.png";
import stampingsLogo from "../assets/ventures/ar-stampings-logo.png";
import tipTopLogo from "../assets/ventures/tiptop-paintbrushes-logo.png";
import communicationsLogo from "../assets/ventures/kb-communications-logo.png";
import studioLogo from "../assets/ventures/anju-art-studio-logo.png";
import groupManagementLogo from "../assets/ventures/kragbuzz-group-management-logo.png";

export const heroSlides = [
  {
    image: hero1,
    mobileImage: hero1Mobile,
    label: "Engineered for ambition",
    title: "Engineered for",
    accent: "ambition.",
    description:
      "A portfolio spanning sportswear, fitness, caps, sports media and more - brought together under the KragBuzz name.",
  },
  {
    image: hero2,
    mobileImage: hero2Mobile,
    label: "Wear your ambition",
    title: "Wear your",
    accent: "ambition.",
    description:
      "Performance apparel built to move with you - from training days to the moments that matter.",
  },
  {
    image: hero3,
    mobileImage: hero3Mobile,
    label: "Move with confidence",
    title: "Move with",
    accent: "confidence.",
    description:
      "Everyday essentials designed for comfort, confidence and the pace of modern life.",
  },
  {
    image: hero4,
    mobileImage: hero4Mobile,
    label: "Built for the game",
    title: "Built for",
    accent: "the game.",
    description:
      "Cricket gear and caps engineered for players who take every inning seriously.",
  },
];

export const highlights = [
  {
    number: "01",
    symbol: "ICC",
    title: "ICC Recognised",
    description: "International Cricket Council recognised",
    href: "https://kragbuzzsports.com/contact-us/",
  },
  {
    number: "02",
    symbol: "₹",
    title: "Made in India",
    description: "Created and manufactured proudly in India",
    href: "https://kragbuzzsports.com/contact-us/",
  },
  {
    number: "03",
    symbol: "KB",
    title: "KragBuzz Sports",
    description: "One-stop solution to sportswear needs",
    href: "https://kragbuzzsports.com/about-kragbuzz-sports/",
  },
];

export const scaleFigures = [
  { value: "200+", label: "Direct & indirect employees" },
  { value: "10+", label: "Exporting countries" },
  { value: "50,000+", label: "Units manufactured every month" },
  { value: "100+", label: "Institutions catered globally" },
  { value: "25+", label: "Dealers within India" },
  { value: "100+", label: "Corporates catered globally" },
];

export const portfolio = [
  {
    name: "KragBuzz",
    category: "SPORTSWEAR & TEAMWEAR",
    href: "https://kragbuzz.com/",
    image: kragbuzz,
    size: "large",
  },
  {
    name: "KragBuzz Retail",
    category: "MULTI-SPORT RETAIL",
    href: "https://kragbuzzsports.com/kragbuzz-retail/",
    image: kragbuzzRetail,
    size: "medium",
  },
  {
    name: "SportzOclock",
    category: "SPORTS MEDIA & NEWS",
    href: "https://sportzoclock.com/",
    image: sportzOclock,
    size: "small",
  },
  {
    name: "Arjun Gupta",
    category: "CRICKET & ENTREPRENEURSHIP",
    href: "https://arjungupta.co.in/",
    image: arjunGupta,
    size: "small",
  },
  {
    name: "Athletico Royaal",
    category: "APPAREL MANUFACTURING",
    href: "https://athleticoroyaal.com/",
    image: athleticoRoyaal,
    size: "small",
  },
] as const;

export const ventures = [
  { name: "A P Fans", image: fansLogo, href: undefined },
  {
    name: "A R Stampings",
    image: stampingsLogo,
    href: "/a-r-stampings",
  },
  {
    name: "Tip Top Paint Brushes",
    image: tipTopLogo,
    href: "/tip-top-paint-brushes",
  },
  {
    name: "K B Communications",
    image: communicationsLogo,
    href: "/kb-communications",
  },
  {
    name: "Anju Gupta’s Art & Craft Studio",
    image: studioLogo,
    href: "/anju-guptas-art-and-craft-studio",
  },
  { name: "KragBuzz Group Management", image: groupManagementLogo, href: undefined },
] as const;
