/*
 * The product photos are numbered in the order of the source page, so sorting their paths
 * gives back that order. The names in the data below sit in the same order and label them.
 */
const photos = import.meta.glob<string>("../assets/product-category/*/*.jpg", {
  eager: true,
  import: "default",
});

const photosByCategory = Object.entries(photos).reduce<Record<string, [string, string][]>>(
  (byCategory, [path, src]) => {
    const slug = path.split("/").at(-2) ?? "";
    (byCategory[slug] ??= []).push([path, src]);
    return byCategory;
  },
  {},
);

for (const entries of Object.values(photosByCategory)) {
  entries.sort(([a], [b]) => a.localeCompare(b));
}

const images = (slug: string) => (photosByCategory[slug] ?? []).map(([, src]) => src);

export type ProductCategory = {
  /** Anchor of the category, also its id on the page. */
  slug: string;
  title: string;
  text: string;
  /** Name of each photo, in the same order as `images`. */
  names: string[];
  images: string[];
};

export const productCategoryIntro =
  "Seven ranges cover almost everything we cut and sew - from a single campaign T-shirt to a full tournament kit and the uniforms a business runs on. Every piece is made to your colours, your logo and your specification.";

export const productCategories: ProductCategory[] = [
  {
    slug: "campaigning",
    title: "Campaigning",
    text: "T-shirts, caps and flags for election drives, rallies and public campaigns - printed with your symbol, slogan and colours.",
    images: images("campaigning"),
    names: [
      "Campaigning Full Sleeve T-Shirt",
      "Campaigning Full Sleeve T-Shirts",
      "Campaigning Plain T-Shirt",
      "Campaigning Plain T-Shirts",
      "Campaigning T-Shirt",
      "Cap",
      "Flag",
    ],
  },
  {
    slug: "friends-and-family",
    title: "Friends & Family",
    text: "Birthday tees, anniversary tops and festival wear, made in small runs for the celebrations closer to home.",
    images: images("friends-and-family"),
    names: [
      "Anniversary T-Shirt",
      "Anniversary Top",
      "Birthday Cap",
      "Birthday Hoodie",
      "Birthday T-Shirt",
      "Birthday T-Shirt White",
      "Festival Tees",
      "Festival Tees 3 Holi",
      "Festival Tees 4 Ganesh Chath",
      "Festival Tees Independence Day",
    ],
  },
  {
    slug: "promotional",
    title: "Promotional",
    text: "Branded giveaways and merchandise - tees, hoodies, caps and bags that carry your name a little further.",
    images: images("promotional"),
    names: [
      "Bags",
      "Cap",
      "Cool Lips T-Shirts",
      "Hoodie",
      "Promotional Black T-Shirt",
      "Promotional Raj Niwas T-Shirt",
    ],
  },
  {
    slug: "school-wear",
    title: "School Wear",
    text: "Uniform sets, house colours, sports kit and reunion wear for schools, colleges and their alumni meets.",
    images: images("school-wear"),
    names: [
      "Bag",
      "Cap",
      "Du Hoodie",
      "Full Sleeve Jersey",
      "Hoodie",
      "School Colored Full Sleeve Set",
      "School Colored Set",
      "School Coloured Set",
      "School Reunion Dress",
      "Sleeveless With Short",
      "Sleeveless",
      "Whites",
    ],
  },
  {
    slug: "team-wear",
    title: "Team Wear",
    text: "Training and playing kit, tracksuits, travel wear and accessories, cut in your club's colours.",
    images: images("team-wear"),
    names: [
      "Cap",
      "Colored Sweater",
      "Full Sleeve Training T-Shirt",
      "Full Sleeve Whites Set",
      "Gym Vest",
      "Half Sleeve Training T-Shirt",
      "Half Sleeve Whites Set",
      "Hoodie",
      "Kit Bag",
      "Playing Full Sleeve Coloured Set",
      "Sipper Bottle",
      "Sleeveless Jacket",
      "Sleeveless T-Shirt",
      "Socks",
      "Tracksuit",
      "Training Lower",
      "Training Shorts",
      "Travelling Bagpack",
      "Travelling Polo",
      "White Sweater",
      "Woolen Cap",
    ],
  },
  {
    slug: "tournament-wear",
    title: "Tournament Wear",
    text: "The full tournament kit - playing whites and coloureds, officials' dress, umpire and scorer sets, and ground staff uniforms.",
    images: images("tournament-wear"),
    names: [
      "Ground Staff Kit",
      "Ground Staff Kit",
      "Management Committee Dress",
      "Management Committee Dress",
      "Tournament White Kit",
      "Tournament White Kit",
      "Tournament White Kit",
      "Tournament White Kits",
      "Tournament Colored Kit",
      "Tournament Colored Kit",
      "Tournament Colored Kit",
      "Tournament Colored Kit",
      "Tournament Colored Kit",
      "Tournament Colored Kit",
      "Tournament Colored Kit",
      "Tournament Playing Kit",
      "Umpire And Scorer Kit",
      "Umpire And Scorer Kit",
    ],
  },
  {
    slug: "work-wear",
    title: "Work Wear",
    text: "Uniforms for hotels, hospitals, factories, kitchens and offices - formal, housekeeping, chef, medical, safety and more.",
    images: images("work-wear"),
    names: [
      "Formal Shirt",
      "Bartender Uniform",
      "Doctor Coat",
      "Formal Shirt",
      "Formal Shirt",
      "Formal Uniform",
      "Half Sleeve Set",
      "Hostess Cap",
      "Housekeeping Dress",
      "T-Shirt",
      "Tracksuit",
      "Bartender Uniform",
      "Cotton Shirt",
      "Formal Uniform",
      "Full Sleeve",
      "Hostess Uniform",
      "House Keeping",
      "Nurse Uniform",
      "Office T-Shirt",
      "Playing Kit",
      "Rain Suit",
      "Bags",
      "Caps",
      "Chef Uniform",
      "House T-Shirts",
      "Housekeeping Dress",
      "Jacket",
      "Patient Dress",
      "Violet Uniform",
      "Rain Suits",
      "Trouser",
      "Bags",
      "Caps",
      "Cotton Shirt",
      "Coverall Suits",
      "Jacket",
      "Laundry Boy",
      "Violet Suit",
      "Uniform",
      "Apron",
      "Coverall Suits",
      "Face Masks",
      "Half Pant",
      "Hoodies",
      "Laundry Dress",
      "Sleeveless Jacket",
      "Summer Dress",
      "Tracksuit",
      "Uniform Of Servers",
      "Full Sleeve Jacket",
      "Gown",
      "Jackets",
      "Jumper",
      "Laundry Uniform",
      "Server",
      "Training T-Shirts",
      "Trouser",
      "Umbrella",
      "Delivery Uniform",
      "Goggles",
      "Polo",
    ],
  },
];

export const productCategoryCta =
  "Tell us what you need and we will match it to a range - or build something new. Unlimited colours, unlimited logos, one point of contact from sample to delivery.";
