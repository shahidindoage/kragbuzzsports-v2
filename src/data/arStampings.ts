import ceilingFans from "../assets/ar-stampings/ceiling-fans.png";
import exhaustFans from "../assets/ar-stampings/exhaust-fans.png";
import logo from "../assets/ar-stampings/logo.png";
import motorStampings from "../assets/ar-stampings/motor-stampings.png";
import pumpAndKit from "../assets/ar-stampings/pump-and-kit.png";
import submersiblePumps from "../assets/ar-stampings/submersible-pumps.png";
import tableFans from "../assets/ar-stampings/table-fans.png";
import type { ImageCardData } from "../components/ui/ImageCard";

export const arLogo = logo;

export const arIntro =
  "AR Stamping is a small scale manufacturing unit in Delhi. We produce high quality stamping and wound stators for O.E.M. supplies. We came into existence in 1995 having 3600 sq. ft area and 20 employees; now we have expanded to 30000 sq ft of R.C.C covered area and a work force of approx 100 men and women. We are in a continuous process of mechanising our processes.";

/** Figures from the story above. */
export const arStats = [
  { value: "1995", label: "Year we came into existence" },
  { value: "30,000 sq ft", label: "R.C.C. covered area" },
  { value: "Approx. 100", label: "Men and women at work" },
];

/** The die charts of kragbuzzsports.com/a-r-stampings, in that page's order. */
export const arProducts: ImageCardData[] = [
  { title: "Ceiling Fans", image: ceilingFans, alt: "Die chart for ceiling fans" },
  { title: "Table Fans", image: tableFans, alt: "Die chart for table fans" },
  { title: "Exhaust Fans", image: exhaustFans, alt: "Die chart for exhaust fans" },
  { title: "Motor Stampings", image: motorStampings, alt: "Die chart for motor stampings" },
  { title: "Submersible Pumps", image: submersiblePumps, alt: "Die chart for submersible pumps" },
  { title: "Pump and Kit", image: pumpAndKit, alt: "Die chart for pump and kit" },
];

export const arMachines = [
  "Power Press",
  "Pneumatic Power Press",
  "Riviting Machine",
  "Surface Grinder",
  "Drill Machine",
  "C/F Winding Machine",
  "T/F Coil Winding Machine",
  "T/F Coil Winding Manual",
  "Straighter",
  "Coil Holder",
  "Generator 62 KV + 125 KVA",
  "Sheet Cutter Manual",
  "Sheet Cutter Electronic",
  "Hydraulic Lifting Table",
  "Hydraulic Jib Crane",
  "Electrical Hoist",
  "Captive Varnishing Plant",
  "T/F C/F Varnishing Oven",
  "Pneumatic Operated Robot U/D",
  "Automatic Lead Stipper",
];

export const arStrengths = [
  {
    title: "Our Team: Fueling Excellence",
    text: "A group of professional engineers, designers, technicians and allied workers come together to form a team at A.R Stampings with a sole view to provide best Electrical Stampings. The company fosters a healthy environment that brings out the best in each person as an individual as well as a team. Each team member at AR Stampings endeavors to combine the power of technology with the creative human mind, thereby providing quality products.",
  },
  {
    title: "Packing Facility: An Added Advantage",
    text: "The company not only keeps a strict vigil on the production process, but also takes heed of packaging facility. We use premium Corrugated Boxes that too of appropriate sizes to prevent any damage. These corrugated boxes are precisely designed as per the dimensions provided by the clients.",
  },
];

export const arCta =
  "We came into existence in 1995 with 20 employees. Today 100 men and women work from 30,000 sq ft of R.C.C. covered area, in a continuous process of mechanising our processes.";
