import logo from "../assets/anju-gupta/logo.png";

/* Glob keys come back in file-name order, and the files are numbered in the order of the source gallery. */
const thumbnails = import.meta.glob("../assets/anju-gupta/gallery/*.jpg", {
  eager: true,
  import: "default",
}) as Record<string, string>;

export const anjuLogo = logo;

export const anjuIntro: string[] = [
  "Mrs. Anju Gupta is a homemaker who is passionate about art and craft work. She loves to cook and is zealous to try new cuisines. Her zeal for art inspired her to learn more than thirty arts and craft forms which include Quilling, Scrapbooking, Pencil Sketching and Water colours amongst many others. She has made over 100 paintings, mostly using materials and tools imported from various parts of the world.",
  "She is extremely fortunate to have a very supportive husband. She is mother to a daughter and a son who happens to be well settled.",
  "Her diverse set of expertise makes her a prolific teacher and her love for art and craft really makes her interested in tutor and nurture anyone who is interested in the same.",
];

/** A few of the more than thirty art and craft forms she has learnt. */
export const anjuArtForms = ["Quilling", "Scrapbooking", "Pencil Sketching", "Water colours"];

export const anjuArtworkIntro =
  "A look at her detailed skill set. She has made over 100 paintings, mostly using materials and tools imported from various parts of the world.";

/** The gallery of kragbuzzsports.com/anju-guptas-art-and-craft-studiohome, in that page's order. */
export const anjuArtwork: string[] = Object.values(thumbnails);
