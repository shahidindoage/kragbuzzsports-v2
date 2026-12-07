import { Accessibility, BookOpen, Globe, GraduationCap, HeartHandshake } from "lucide-react";
import logo from "../assets/what-we-do/kragbuzz-foundation.jpg";
import type { Feature } from "../components/ui/FeatureGrid";

export const foundationLogo = logo;

export const foundationIntro: string[] = [
  "The Kragbuzz Sports & Fitness Foundation for Children is built on a simple belief: guiding children at a young age shapes their complete development, and prepares them to work towards their goals.",
  "Through mentorship, sports education, scholarships, exchange programmes and dedicated support for children with disabilities, the foundation works to make sport and fitness accessible to every young person - whatever their circumstances.",
];

/** The programmes of kragbuzzsports.com/foundation-for-children, in that page's order. */
export const foundationProgrammes: Feature[] = [
  {
    icon: GraduationCap,
    title: "Mentorship Programmes for Children",
    text: "We are ardent believers in guiding children at a young age for their complete development and preparation to work towards their goals. Hence, we provide mentorship programmes for such children to hone their talents and to get the right guidance at the right time.",
  },
  {
    icon: BookOpen,
    title: "Sports Education for Children",
    text: "We all know that sports education is as important as having talent. To give better shape to the talent of students, sports education is offered to interested students by us. We take care of all their needs to offer them the best possible environment for becoming a better sportsperson.",
  },
  {
    icon: HeartHandshake,
    title: "Scholarship Programmes for Underprivileged",
    text: "To support underprivileged children who cannot afford sports education, we offer scholarships so that they can also follow their dreams and not feel stifled by their incapacity of any kind.",
  },
  {
    icon: Globe,
    title: "Sports Exchange Programmes for Young Athletes",
    text: "Young athletes who want to experience exposure in various situations and places are promoted by offering sports exchange programmes to learn more than they already know and hence, grow as well as improve their game.",
  },
  {
    icon: Accessibility,
    title: "Sports Development Programmes for the Disabled",
    text: "We give special care and attention not just to normal athletes, but also to physically challenged or disabled students, so that they also get equal training and guidance opportunities to showcase their potential and win accolades.",
  },
];

export const foundationCta =
  "Whether you want to mentor a child, sponsor a scholarship or partner with us on a development programme, the foundation would love to hear from you.";
