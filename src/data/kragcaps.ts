import logo from "../assets/kragcaps/logo.png";
import baseballCap6Panel from "../assets/kragcaps/baseball-cap-6-panel.jpg";
import baggyCap from "../assets/kragcaps/baggy-cap.jpg";
import baseballCap5Panel from "../assets/kragcaps/baseball-cap-5-panel.jpg";
import baseballCapMoonCut from "../assets/kragcaps/baseball-cap-moon-cut.jpg";
import beanie from "../assets/kragcaps/beanie.jpg";
import bucketHat from "../assets/kragcaps/bucket-hat.jpg";
import capWithSideMesh from "../assets/kragcaps/cap-with-side-mesh.jpg";
import snapback from "../assets/kragcaps/snapback.jpg";
import runnersUltraCap from "../assets/kragcaps/runners-ultra-cap.jpg";
import visor from "../assets/kragcaps/visor.jpg";
import golfCap from "../assets/kragcaps/golf-cap.jpg";
import panamaHat from "../assets/kragcaps/panama-hat.jpg";
import woolenCap from "../assets/kragcaps/woolen-cap.jpg";
import airHostessCap from "../assets/kragcaps/air-hostess-cap.jpg";
import chefCap from "../assets/kragcaps/chef-cap.jpg";
import cadetCap from "../assets/kragcaps/cadet-cap.jpg";
import fishingHat from "../assets/kragcaps/fishing-hat.jpg";
import type { ImageCardData } from "../components/ui/ImageCard";

export const kragcapsLogo = logo;

export const kragcapsIntro: string[] = [
  "KragCaps provides a plethora of caps and hats for a number of occasions, as per your requirements. With KragCaps, be assured of the quality of the caps and hats.",
  "We pay special attention to building our customer value, and hence you’ll never regret shaking hands with us for your needs. After understanding your requirements, we come up with the plan on designing and furnishing you with the best products within a set time-limit.",
  "At KragCaps, we focus on delivering products which match a basic standard and product quality. Hence, our products are always quality oriented as well as cost effective too.",
];

/** The six steps of kragbuzzsports.com/kragcaps, in that page's order. */
export const kragcapsProcess = [
  {
    title: "Initial Brief",
    text: "We start with a conversation: the occasion, the quantity, the fabric and the look you have in mind.",
  },
  {
    title: "Designing",
    text: "Our team turns the brief into designs and mock-ups, so you see the cap before anything is made.",
  },
  {
    title: "Plan & Strategy",
    text: "Materials, timelines and pricing are locked in, with a clear production schedule for the order.",
  },
  {
    title: "Production",
    text: "The caps are made in-house, with each stage checked against the sample you approved.",
  },
  {
    title: "QC",
    text: "Every piece is inspected for stitching, fit and finish before it is packed for dispatch.",
  },
  {
    title: "Delivery",
    text: "Packed and shipped to your schedule, with the order tracked through to your door.",
  },
];

export const kragcapsRangeIntro =
  "From the six-panel baseball cap to the panama hat, a look at the headwear we make for teams, corporates and everyday wear.";

/** The cap and hat range of kragbuzzsports.com/kragcaps, in that page's order. */
export const kragcapsProducts: ImageCardData[] = [
  { title: "Baseball Cap - 6 Panel", image: baseballCap6Panel, alt: "Six panel baseball cap" },
  { title: "Baggy Cap", image: baggyCap, alt: "Baggy cap" },
  { title: "Baseball Cap - 5 Panel", image: baseballCap5Panel, alt: "Five panel baseball cap" },
  { title: "Baseball Cap - Moon Cut", image: baseballCapMoonCut, alt: "Moon cut baseball cap" },
  { title: "Beanie", image: beanie, alt: "Beanie cap" },
  { title: "Bucket Hat", image: bucketHat, alt: "Bucket hat" },
  { title: "Cap With Side Mesh", image: capWithSideMesh, alt: "Cap with side mesh" },
  { title: "Snapback", image: snapback, alt: "Snapback cap" },
  { title: "Runners - Ultra Cap", image: runnersUltraCap, alt: "Runners ultra cap" },
  { title: "Visor", image: visor, alt: "Visor" },
  { title: "Golf Cap", image: golfCap, alt: "Golf cap" },
  { title: "Panama Hat", image: panamaHat, alt: "Panama hat" },
  { title: "Woolen Cap", image: woolenCap, alt: "Woolen cap" },
  { title: "Air Hostess Cap", image: airHostessCap, alt: "Air hostess cap" },
  { title: "Chef Cap", image: chefCap, alt: "Chef cap" },
  { title: "Cadet Cap", image: cadetCap, alt: "Cadet cap" },
  { title: "Fishing Hat", image: fishingHat, alt: "Fishing hat" },
];

export const kragcapsCta =
  "Tell us the occasion, the fit and the finish you have in mind, and we will design and deliver the headwear that matches - on time and within budget.";
