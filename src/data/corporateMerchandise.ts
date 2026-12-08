import bannerImage from "../assets/corporate-merchandise/04.jpg";
import introImage from "../assets/corporate-merchandise/intro.jpg";
import { Eye, Heart, RefreshCw, Smile, TrendingUp } from "lucide-react";
import type { Feature } from "../components/ui/FeatureGrid";

export const corporateMerchandiseBanner = bannerImage;
export const corporateMerchandiseIntroImage = introImage;

export const corporateMerchandiseIntro: string[] = [
  "We realise the value of branding in today's age. With proper merchandising, we offer the best branding solutions for you to outshine others in your industry.",
  "At KragBuzz, we have curated several merchandising solutions for you to market yourself and your services with the best quality merchandised products. You name the product, and we offer merchandising solutions for it.",
];

export const corporateMerchandiseBenefitsIntro =
  "Branded merchandise does more than fill a goodie bag. Done well, it works for you long after the event.";

/** "How would you benefit?", with a line on each reason. */
export const corporateMerchandiseBenefits: Feature[] = [
  {
    icon: TrendingUp,
    title: "Higher revenues",
    text: "Merchandise that people actually want to own turns a branding budget into a revenue line.",
  },
  {
    icon: Smile,
    title: "More satisfied shoppers",
    text: "Quality fabric, clean prints and a finish that matches the brand it carries.",
  },
  {
    icon: RefreshCw,
    title: "Retention & engagement",
    text: "A useful, well-made item keeps your name in daily use, not in a drawer.",
  },
  {
    icon: Heart,
    title: "Brand loyalty",
    text: "People wear what they are proud to be associated with - and come back for more.",
  },
  {
    icon: Eye,
    title: "Brand recognition",
    text: "Every cap, bag and bottle carries your logo into places advertising cannot reach.",
  },
];

export const corporateMerchandiseGalleryIntro =
  "A look at the merchandise we produce - apparel, headwear, bags, drinkware, stationery, awards and the small giveaways that finish a campaign. Tell us the product and we will quote it in your branding.";

/*
 * The photos of kragbuzzsports.com/corporate-merchandise. They are numbered in the order of
 * the source gallery; the banner and the intro photo are used elsewhere on the page.
 */
const galleryFiles = import.meta.glob<string>(
  [
    "../assets/corporate-merchandise/*.jpg",
    "../assets/corporate-merchandise/*.jpeg",
  ],
  { eager: true, import: "default" },
);

const usedElsewhere = new Set(["04.jpg", "intro.jpg"]);

export const corporateMerchandiseGallery: string[] = Object.entries(galleryFiles)
  .filter(([path]) => !usedElsewhere.has(path.split("/").at(-1) ?? ""))
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src]) => src);

export const corporateMerchandiseCta =
  "Send us the product, the quantity and your artwork - we will mock it up, sample it where needed, and deliver your branding on something people keep.";
