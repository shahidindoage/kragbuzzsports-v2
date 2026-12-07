import men01 from "../assets/products/men-wear/01.jpg";
import men02 from "../assets/products/men-wear/02.jpg";
import men03 from "../assets/products/men-wear/03.jpg";
import men04 from "../assets/products/men-wear/04.jpg";
import men05 from "../assets/products/men-wear/05.jpg";
import men06 from "../assets/products/men-wear/06.jpg";
import men07 from "../assets/products/men-wear/07.jpg";
import men08 from "../assets/products/men-wear/08.jpg";
import men09 from "../assets/products/men-wear/09.jpg";
import women01 from "../assets/products/women-wear/01.jpg";
import women02 from "../assets/products/women-wear/02.jpg";
import women03 from "../assets/products/women-wear/03.jpg";
import women04 from "../assets/products/women-wear/04.jpg";
import women05 from "../assets/products/women-wear/05.jpg";
import women06 from "../assets/products/women-wear/06.jpg";
import women07 from "../assets/products/women-wear/07.jpg";
import women08 from "../assets/products/women-wear/08.jpg";
import acc01 from "../assets/products/accessories/01.jpg";
import acc02 from "../assets/products/accessories/02.jpg";
import acc03 from "../assets/products/accessories/03.jpg";
import acc04 from "../assets/products/accessories/04.jpg";
import acc05 from "../assets/products/accessories/05.jpg";
import acc06 from "../assets/products/accessories/06.jpg";
import acc07 from "../assets/products/accessories/07.jpg";
import acc08 from "../assets/products/accessories/08.jpg";
import acc09 from "../assets/products/accessories/09.jpg";
import acc10 from "../assets/products/accessories/10.jpg";
import acc11 from "../assets/products/accessories/11.jpg";
import acc12 from "../assets/products/accessories/12.jpg";
import acc13 from "../assets/products/accessories/13.jpg";
import acc14 from "../assets/products/accessories/14.jpg";
import acc15 from "../assets/products/accessories/15.jpg";
import acc16 from "../assets/products/accessories/16.jpg";
import productsStoryImage from "../assets/about-kragbuzz-sports/story.jpg";
import type { ImageCardData } from "../components/ui/ImageCard";

export const productsStory = productsStoryImage;

export const productsIntro: string[] = [
  "KragBuzz Apparels and Accessories specialises in the supply of unique, high-quality athletic uniforms and sports apparel.",
  "Established in 2015, our speciality is cut and sew, sublimation garments and custom-made sports uniforms. We have worked with numerous schools, teams, leagues and corporates from throughout the world, and are dedicated to providing an affordable, value-for-money alternative for the supply of uniforms across all sports.",
  "We are able to fully customise apparel to your requirements, and offer the highest quality fabrics, embroidery and sublimation for all uniform types.",
];

export const productsChecklist: string[] = [
  "Choose from our extensive product line of sports apparel.",
  "Work with our graphic artist to personalise the clothing with your own logo or school style, with unlimited colours and logos.",
  "We can design a garment for you, or you can bring your current sports uniform or a new design to us.",
  "Give us your current logo design, or we can create a new and exciting logo for your school to make it stand out from the rest.",
];

export const productsApproach: string[] = [
  "Our clients appreciate the service-oriented attitude, the regular communication and the ease associated with placing their orders. Our commitment is to make orders quickly and efficiently, in the highest quality product at a price that cannot be beaten, with absolute superior service.",
  "We aim to mock up your design within 3 days, provide samples if required, and deliver your finished product within 4 weeks of artwork sign-off.",
];

export const productsCraft: string[] = [
  "From match-day wear to training wear to post-game leisure wear, we can create a completely bespoke collection that is unique to you. Sublimation, embroidery, screen and high-density printing. High-performance sportswear fabrics are available in lightweight and 4-way stretch materials.",
  "Our highly creative and professional in-house design team can create whatever style of design suits your needs. Whether you want to revamp an old design or create something completely new and eye-catching, our design studio will do it for you.",
  "We specialise in the design and manufacturing of high-quality, high-performance, stylish customised sportswear and teamwear for men, women and youth. We have supplied to sports teams, clubs, sporting leagues and corporates across the UK, Europe, Australia, USA and India.",
];

/** The timings of an order, as the original page describes them. */
export const productsSteps = [
  {
    title: "Design & mock-up",
    text: "Send us your logo or idea and our in-house design team turns it into a garment mock-up - within 3 days.",
  },
  {
    title: "Sample & sign-off",
    text: "We produce a sample where the order calls for one, refine it with you, and lock the artwork once you are happy.",
  },
  {
    title: "Production & delivery",
    text: "Your finished product is cut, sewn and printed, then delivered within 4 weeks of artwork sign-off.",
  },
];

export type ProductRange = {
  /** Anchor of the range, also its id on the page. */
  slug: string;
  title: string;
  text: string;
  items: ImageCardData[];
};

const card = (image: string, title: string): ImageCardData => ({
  image,
  title,
  alt: `KragBuzz ${title.toLowerCase()}`,
});

/** The product line of kragbuzzsports.com/products, in that page's order. */
export const productRanges: ProductRange[] = [
  {
    slug: "men-wear",
    title: "Men Wear",
    text: "The core of every kit - polos, tees, trousers and shorts, plus the layers a season needs.",
    items: [
      card(men01, "Polos"),
      card(men02, "Short Sleeve"),
      card(men03, "Sleeveless Tanks"),
      card(men04, "Long Sleeve"),
      card(men05, "Trousers"),
      card(men06, "Shorts"),
      card(men07, "Track Suits"),
      card(men08, "Jackets"),
      card(men09, "Hoodies"),
    ],
  },
  {
    slug: "women-wear",
    title: "Women Wear",
    text: "The same fabrics and finishes, cut to a women's fit - from training tops to tights and tracksuits.",
    items: [
      card(women01, "Polos"),
      card(women02, "Short Sleeves"),
      card(women03, "Sleeveless"),
      card(women04, "Hoodies"),
      card(women05, "Shorts"),
      card(women06, "Jackets"),
      card(women07, "Tights"),
      card(women08, "Track & Suits"),
    ],
  },
  {
    slug: "accessories",
    title: "Accessories",
    text: "Everything that finishes a kit - headwear, bags, socks and the small pieces players ask for.",
    items: [
      card(acc01, "Caps"),
      card(acc02, "Bags"),
      card(acc03, "Hats"),
      card(acc04, "Bibs"),
      card(acc05, "Woolen Gloves"),
      card(acc06, "Supporter"),
      card(acc07, "Wristbands/Headbands"),
      card(acc08, "Gym Gloves"),
      card(acc09, "Sipper"),
      card(acc10, "Compression"),
      card(acc11, "Fielding Sleeves"),
      card(acc12, "Buffs"),
      card(acc13, "Socks"),
      card(acc14, "Towels"),
      card(acc15, "Sports Bra"),
      card(acc16, "Woolen Cap"),
    ],
  },
];

export const productsCta =
  "From match-day wear to training and post-game leisure, we can put together a bespoke collection that is unique to you - and quote it before anything goes to the floor.";
