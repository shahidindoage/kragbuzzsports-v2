import type { SocialProfiles } from "./whatWeDo";
import chiefExecutiveOfficer from "../assets/about/chief-executive-officer.jpg";
import chiefOperatingOfficer from "../assets/about/chief-operating-officer.jpg";
import managingDirector from "../assets/about/managing-director.jpg";
import apFansLogo from "../assets/ventures/ap-fans-logo.png";
import anjuArtStudioLogo from "../assets/ventures/anju-art-studio-logo.png";
import arStampingsLogo from "../assets/ventures/ar-stampings-logo.png";
import cascadesIndiaLogo from "../assets/ventures/cascades-india-logo.png";
import kbCommunicationsLogo from "../assets/ventures/kb-communications-logo.png";
import kragbuzzLogo from "../assets/ventures/kragbuzz-sportswear-logo.png";
import kragbuzzSportsManagementLogo from "../assets/ventures/kragbuzz-group-management-logo.png";
import kragcapsLogo from "../assets/ventures/kragcaps-logo.png";
import kragfitLogo from "../assets/ventures/kragfit-logo.png";
import oneDreamOneLifeLogo from "../assets/ventures/one-dream-one-life-logo.png";
import orangeBuzzLogo from "../assets/ventures/orange-buzz-logo.png";
import sportzOClockLogo from "../assets/ventures/sportz-o-clock-logo.png";
import tiptopLogo from "../assets/ventures/tiptop-paintbrushes-logo.png";

/** How the group grew from 1995 onwards, as told on kragbuzzsports.com/about-kragbuzz. */
export const aboutStory: string[] = [
  "In 1995, RCG Group opened the doors of its very first initiative, AR Stampings with the Manufacturing of Electrical Motors, Rotors, Stators & Stampings. The business was founded by Mr. Rajesh Gupta. To meet his ambitious plans for growth and diversification, in 2007, Mr. Gupta ventured into paintbrush business with the launch of Tip Top Paint Brushes.",
  "In 2015, Arjun Gupta, third generation from the family followed his father’s entrepreneurial enthusiasm and established Kragbuzz Apparel and Accessories. His passion for sports comes from his own experience in playing professional cricket across the globe.",
  "In 2018, KragCaps, a headgear venture was added into the wide range of businesses under RCG group. This was quickly followed by the birth of Kragfit and Sportz O Clock the following year.",
  "It’s 2020 and we have kicked off the plan for KB Communications and Kragbuzz Sports Management.",
];

export const whoWeAreIntro =
  "Over the past 25 years, we have continued to grow cautiously in terms of Mind and Machine, striving to launch new products and services with the latest technology using the best possible platforms.";

/** Each point is one or more paragraphs. */
export const whoWeArePoints: string[][] = [
  [
    "When it comes to sports, we, at RCG Group have diversified into various verticals. Media, sponsorship, apparels, accessories, kits, original content, management and marketing…RCG is all that and much more!",
  ],
  [
    "We’re a thoughtful team of passionate individuals, thinkers, achievers, doers & learners, committed to realising ambitious ideas and redefining excellence everyday with our consistent efforts, to expand our horizons globally.",
  ],
  [
    "We have a huge range of sports equipment, sports accessories and apparel.",
    "Kragbuzz has also widened its sphere in sports management, sports consultancy, conceptualisation, athlete representation, sports asset management & marketing, event management, media rights distribution, sponsorship, live entertainment, and original content production services.",
  ],
  [
    "Our mission at RCG group is to excel at everything we do. We have the zeal, passion & energy to make things happen. We come with years of experience in the industry that gives us an edge in knowing what works and what doesn’t. And that, coupled with the quality we deliver has made us keep going year on year.",
  ],
];

export type Manager = {
  name: string;
  position: string;
  image: string;
  /** Only the networks that are listed are shown. The live site has placeholders for all of them. */
  socials: Partial<SocialProfiles>;
};

export const management: Manager[] = [
  {
    name: "Rajesh Gupta",
    position: "Managing Director",
    image: managingDirector,
    socials: { facebook: "#", x: "#", linkedin: "#" },
  },
  {
    name: "Lakshita Gupta",
    position: "Chief Operating Officer",
    image: chiefOperatingOfficer,
    socials: { facebook: "#", x: "#", linkedin: "#" },
  },
  {
    name: "Arjun Gupta",
    position: "Chief Executive Officer",
    image: chiefExecutiveOfficer,
    socials: { facebook: "#", x: "#", linkedin: "#" },
  },
];

/** The logo wall on the About page, in the order used on kragbuzzsports.com. */
export const aboutBrands = [
  { name: "KragCaps", logo: kragcapsLogo },
  { name: "Sportz O Clock", logo: sportzOClockLogo },
  { name: "A R Stampings", logo: arStampingsLogo },
  { name: "Tip Top Paint Brushes", logo: tiptopLogo },
  { name: "Cascades India", logo: cascadesIndiaLogo },
  { name: "Orange Buzz", logo: orangeBuzzLogo },
  { name: "KragBuzz Sports Management", logo: kragbuzzSportsManagementLogo },
  { name: "Kragfit", logo: kragfitLogo },
  { name: "A P Fans", logo: apFansLogo },
  { name: "KragBuzz", logo: kragbuzzLogo },
  { name: "Anju Gupta’s Art & Craft Studio", logo: anjuArtStudioLogo },
  { name: "KB Communications", logo: kbCommunicationsLogo },
  { name: "One Dream One Life", logo: oneDreamOneLifeLogo },
];
