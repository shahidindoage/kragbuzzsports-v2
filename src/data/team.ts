import { management } from "./about";
import lakshitaGupta from "../assets/team/lakshita-gupta.jpg";
import arjunGupta from "../assets/team/arjun-gupta.jpg";
import rajeshGupta from "../assets/team/rajesh-gupta.jpg";

/** Job titles live with the management list on the About page. */
const positions: Record<string, string> = Object.fromEntries(
  management.map(({ name, position }) => [name, position]),
);

export type ProfileSection = {
  heading: string;
  /** A single line, shown as a paragraph. */
  text?: string;
  /** Shown as a bulleted list. */
  items?: string[];
};

export type TeamProfile = {
  name: string;
  position: string;
  image: string;
  /** Paragraphs shown under the name, before the sections. */
  intro?: string[];
  sections: ProfileSection[];
  website?: { label: string; href: string };
};

/** The management profiles of kragbuzzsports.com/team, in that page's order. */
export const teamProfiles: TeamProfile[] = [
  {
    name: "Rajesh Gupta",
    position: positions["Rajesh Gupta"],
    image: rajeshGupta,
    sections: [
      {
        heading: "Education",
        text: "School- St.Xaviers School, Delhi/ Modern School, Barakhamba Road College – St. Stephens College, New Delhi ( Graduation)",
      },
      {
        heading: "Sports career",
        items: [
          "Member – Delhi University Cricket Team",
          "Captain – St. Stephens College Cricket Team",
          "Nationals – Badminton",
          "Member – Sussex Cricket Team",
        ],
      },
    ],
  },
  {
    name: "Arjun Gupta",
    position: positions["Arjun Gupta"],
    image: arjunGupta,
    sections: [
      {
        heading: "Education",
        items: [
          "School – Modern School, Barakhamba Road",
          "B.Com Hons (Graduation) – Hansraj College, Delhi University",
          "Travel & Tourism Management – Jamia Milia Islamia",
          "MBA (International Business) Sikkim Manipal University",
          "LLB – Lloyd Law College (CCSU)",
          "Level 1 Cricket Coach Course, Cricket South Africa",
        ],
      },
      {
        heading: "Sports career",
        items: [
          "Captain – Modern School Cricket Team",
          "Captain – Hansraj College Cricket Team",
          "Delhi State Team (Age Group Cricket) 2004 to 2014",
          "Delhi University Cricket Team 2012",
          "Delhi Rani Team 2017-18",
          "Pulborough Cricket Team, Sussex, UK",
        ],
      },
      {
        heading: "Other activities",
        items: ["Member – DAV United Sports", "Secretary, Roshanara Club Cricket (2017-2019)"],
      },
    ],
    website: { label: "View My Website – arjungupta.co.in", href: "https://arjungupta.co.in/" },
  },
  {
    name: "Lakshita Gupta",
    position: positions["Lakshita Gupta"],
    image: lakshitaGupta,
    intro: [
      "Lakshita Gupta began her career as a freelance content writer, gaining unparalleled experience in writing content in the fashion space, while also establishing herself as a respected name in the writer’s community.",
      "Currently, she holds the position of Chief Operating Officer (COO) and is heading the Online and E-commerce business for Kragbuzz Sports.",
      "Lakshita is widely known for her professional, positive, and punctual nature.",
    ],
    sections: [
      {
        heading: "Education",
        items: [
          "Schooling : GD Goenka Public School, Rohini.",
          "Graduation: English Honours, SGTB Khalsa College, Delhi University",
          "Post-Graduation : Masters in English Literature, IP University, Dwarka",
          "French Language – Advanced Level 1 & 2, Alliance Francaise, Delhi",
        ],
      },
    ],
  },
];
