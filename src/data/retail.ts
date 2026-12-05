import { Crown, Shirt, Store } from "lucide-react";
import products from "../assets/retail/products.png";
import team from "../assets/retail/team.png";
import type { Feature } from "../components/ui/FeatureGrid";

export const retailWebsite = "https://kragbuzzretail.in/";

export const retailQuote =
  "“Growth is never mere by chance, it is the result of forces working together”";

export const retailIntro: string[] = [
  "One such dream was carried by the founder of Kragbuzz Sports, ‘Mr. Arjun Gupta’ who always envisioned a one stop destination for all sports lovers such as himself to gain access to everything related to sports under one roof.",
  "Kragbuzz Retail, a subsidiary of brand Kragbuzz, has recently launched its first multi sports brand flagship store in Noida which offers a one step solution to all your sports needs, be it clothing, equipment, accessories, or footwear.",
  "Our greatest distinguishing feature is to offer a curated collection of quality products, specially handpicked for our customers and ensuring that they get the best products at affordable prices without compromising on quality.",
  "We offer a wide range of sports equipment and accessories across different sports categories – cricket, football, basketball, tennis, badminton, swimming, and many more.",
];

/** Two text columns: the brands and the team, then the founder and the store. */
export const retailDetails: string[][] = [
  [
    "Kragbuzz Retail takes pride in providing its customers with the latest and most innovative sports equipment from well-known brands such as – SG, SS, BDM, KOOKABURRA, NEW BALANCE, YONEX, SPEEDO, COSCO, NIVIA to name a few.",
    "The team at Kragbuzz Retail comprises of experienced professionals who are passionate about sports and have in-depth knowledge of the products they offer. The company’s staff is always willing to provide expert advice to customers to choose the right sports equipment to suit their needs and budget.",
  ],
  [
    "The brand’s founder, Arjun, has a deep relationship with cricket and understands the needs of sportspersons. His aim is to provide the quality products that meet the requirements of athletes and sports enthusiasts.",
    "The store is specifically designed to provide customers with an immersive shopping experience, with a focus on creating a welcoming environment that encourages interaction and engagement with other sports enthusiasts. We believe that sports should be accessible to everyone, and our goal is to make that a reality.",
  ],
];

export const retailHighlights: Feature[] = [
  {
    icon: Crown,
    title: "Premium Quality Guaranteed",
    text: "We only source our materials from the highest quality manufacturers, so you can be sure that you are getting the best when you shop with Kragbuzz.",
  },
  {
    icon: Shirt,
    title: "Style and Comfort",
    text: "Our product range is carefully curated to ensure that you always look stylish while also feeling comfortable in whatever sportswear you choose.",
  },
  {
    icon: Store,
    title: "Wide Selection of Brands",
    text: "Choose from a variety of popular brands like Puma and more! We have something for everyone’s taste so you can find what’s perfect for you.",
  },
];

export const retailExperience = [
  {
    title: "Easy shopping",
    accent: "experience.",
    text: "As a sports store, providing an easy shopping experience for our customers is a top priority. Our checkout process is streamlined, with easy-to-use payment options and a simple checkout form. We also offer a responsive customer support team that can quickly address any issues or concerns that customers may have. We strive to make shopping for sports gear and equipment as easy and stress-free as possible for our customers. We are committed to providing high-quality products and exceptional customer service, and we believe that an easy shopping experience is a key component of achieving that goal.",
    image: team,
    alt: "Kragbuzz Retail team members inside the store",
  },
  {
    title: "Community of",
    accent: "sports enthusiasts.",
    text: "Kragbuzz Retail is committed to providing its customers with the best quality sports equipment and accessories and promoting sports and fitness in the community. The store aims to be a place of interest for not just buyers but also wants to build a community of sports enthusiasts.",
    image: products,
    alt: "Sports accessories on display at Kragbuzz Retail",
  },
];

export const retailCta =
  "Step into Kragbuzz Retail – where passion meets performance. From cricket bats to swimming gear, we offer the latest equipment from top brands like SG, SS, YONEX, SPEEDO, and more. Whether you’re a beginner or a seasoned athlete, our expert team is here to help you find the perfect gear to match your game.";
