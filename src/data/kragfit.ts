import { Dumbbell, HeartPulse, Shirt } from "lucide-react";
import logo from "../assets/what-we-do/kragfit.jpg";
import type { Feature } from "../components/ui/FeatureGrid";

export const kragfitLogo = logo;

export const kragfitIntro =
  "Kragfit offers a complete assortment of fitness solutions; from anything to everything that you need to remain fit. From apparels to equipment, from nutritional tips to expert’s opinion, you name it, we have it.";

export const kragfitOffers = [
  "Fitness Consultancy",
  "Apparels and Merchandise",
  "Fitness Equipment",
  "Nutrition & Wellness",
];

export const kragfitOutro =
  "It goes without saying that fitness is a vital part of the daily lifestyles of people today. Keeping this in mind, we at Kragfit offer you an assortment of end to end solutions to cater to your daily health requirements.";

export const kragfitHighlights: Feature[] = [
  {
    icon: HeartPulse,
    title: "Fitness Consultancy",
    text: "Keep yourself healthy and updated by subscribing to our health blog. Along with this, you can get access to exceptional expert guidance to help you with their professional knowledge.",
  },
  {
    icon: Dumbbell,
    title: "Fitness Equipment",
    text: "We provide specialized training to maximize the impact of your work out with our customized range of equipment. You name the equipment and we offer it to you. For all fitness regimes, we provide the best quality and fitness-centric equipment in the industry. Our expertise will also ensure you quality fitness regime by supplying specialized equipment that caters to your need.",
  },
  {
    icon: Shirt,
    title: "Apparels and Merchandise",
    text: "Our apparel range provides sports persons with high quality and durable fitness wear and kits, which not only makes you look good but also ensures that you can invest your 100% in the game. From logo printing to sublime printing at your back, Kragfit again offers you end to end solutions for all your fitness apparel needs.",
  },
];
