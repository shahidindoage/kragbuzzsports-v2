import contentImage from "../assets/sports-management/content.jpg";
import destination01 from "../assets/sports-management/destination-01.png";
import destination02 from "../assets/sports-management/destination-02.png";
import destination03 from "../assets/sports-management/destination-03.png";
import destination04 from "../assets/sports-management/destination-04.png";
import destination05 from "../assets/sports-management/destination-05.png";
import destination06 from "../assets/sports-management/destination-06.png";
import destination07 from "../assets/sports-management/destination-07.png";
import destination08 from "../assets/sports-management/destination-08.png";
import eventsImage from "../assets/sports-management/events.jpg";
import mediaImage from "../assets/sports-management/media.jpg";
import merchandisingImage from "../assets/sports-management/merchandising.jpg";
import sponsorshipImage from "../assets/sports-management/sponsorship.jpg";
import talentImage from "../assets/sports-management/talent-representation.jpg";
import tourCoachingImage from "../assets/sports-management/tour-coaching.png";
import tourCorporateImage from "../assets/sports-management/tour-corporate.png";
import tourEducationalImage from "../assets/sports-management/tour-educational.png";

export const sportsManagementLead =
  "Kragbuzz offers you an exclusive service of personalized training to enhance your specific skill set.";

export const sportsManagementIntro: string[] = [
  "Once you join hands with us and sign up with our sports management group, we take the responsibility of your career ranging from customized diet plans to skill-specific workout routines. We make all the effort to make you a better athlete and give you an extra edge over others.",
  "In today’s sports industry where the competition is cut-throat, a little bit of a difference can make or break your career. In this rat race, we take the accountability and onus of bringing the spotlight on you. When you are putting your best foot forward into your sport, we take all the efforts in other aspects from your specialized training to special exposure trips to provide a technical advantage to you. Further, we ensure that all your logistics are in place.",
  "Do you want to train with the best abroad? Just hit us up, we will come to you with all that you want. Our range for services doesn’t just end with a personal trainer, we provide you services of a physiotherapist, a nutritionist, and even a video analyst. You come to us with your need, we have a solution ready for you.",
];

export const servicesIntro =
  "Whether you aim to become a wrist spinner, a wicket-keeper or a football goalkeeper, we have got you covered! All you need to do is to reach out to us and we will take the responsibility to train you under the guidance of the best professionals who will bring out the best in you";

export type Service = {
  title: string;
  image: string;
  alt: string;
  /** Shown as a bulleted list. */
  items?: string[];
  /** Shown as paragraphs. */
  paragraphs?: string[];
};

/** The services of kragbuzzsports.com/sports-management, in that page's order. */
export const services: Service[] = [
  {
    title: "Talent Representation",
    image: talentImage,
    alt: "A football lying on the grass",
    items: [
      "Endorsements, Appearances, Promotions, Merchandising, Licensing and advertisements.",
      "Contract negotiation and drafting.",
      "Legal advice.",
      "Management of CSR and charitable activities.",
      "Lifestyle services.",
      "Social media management.",
    ],
  },
  {
    title: "Sports Merchandising & Licensing",
    image: merchandisingImage,
    alt: "A tennis ball bouncing on a court",
    items: [
      "Tournament specific merchandise",
      "Product Development in terms of Cost and Range",
      "Promotions",
      "Brand Awareness",
    ],
  },
  {
    title: "Media & Advertising",
    image: mediaImage,
    alt: "A volleyball player holding the ball under one arm",
    items: [
      "Branding",
      "Media Buying",
      "Digital Marketing",
      "Public Relations & Social Media",
      "Event Management",
      "Graphic Design",
      "Outdoor Advertising",
      "ATL/BTL Marketing",
    ],
  },
  {
    title: "Sponsorship Management",
    image: sponsorshipImage,
    alt: "A swimmer mid-stroke",
    items: [
      "Strategy Planning and Negotiations",
      "Complete Management rights",
      "Leverage Planning and Execution",
      "Identifying Sponsorship Assets",
      "Asset Evaluation and Negotiation",
      "Maximizing Rights and Asset Value",
      "Managing Sponsorship Portfolios",
      "Creating ROO and ROI Frameworks",
      "Partnership Activation Strategy and Execution Framework",
    ],
  },
  {
    title: "Sports Event Management",
    image: eventsImage,
    alt: "A young footballer kicking a ball",
    paragraphs: [
      "Are you planning to host a sporting event?",
      "You just have to think and we materialize it for you!",
      "All you need to do is to let us know what you want and leave the rest on us. With our exceptional operational and technical expertise, we bring you an array of services that can effectively put your dream to reality.",
      "From planning and executing a cricket tournament at a small level to even organizing a multinational corporate tournament – we do it all for you! Once you sign us up, we take care of your event right from basic conceptualization to full-fledged execution. At Kragbuzz, we offer you an assortment of end to end services for corporate events, meetings or professional sports tournaments.",
      "When you work with us, the cherry on top is that your apparel and merchandise needs are all fulfilled in the house! We have already worked with a brand like DAV United, etc. Kragbuzz has already created a brand for itself. And we ensure you that our quality services and technical superiority will fulfill your expectations to the fullest.",
    ],
  },
  {
    title: "Sports Content Creation",
    image: contentImage,
    alt: "The lanes of a running track",
    paragraphs: [
      "We, at Kragbuzz, realize and thoroughly comprehend the fundamental need of proper sports content for people to get eventful and pivotal scoop and important reflections about various sports.",
      "To cater to this need of the hour, we offer services to come up with sports content ranging from interviews, columns to articles by experts from various areas of sports to give the best insights of the industry to you.",
      "So, you now know whom to reach out to for the right kind of content creation about any sport. Kragbuzz is your one- stop-shop!",
    ],
  },
];

export const tourismIntro: string[] = [
  "Has it been a dream for you to train abroad with the best? Do you want to send your team for exposure trips abroad? If you do so, Kragbuzz offers you hassle free sports tourism services by arranging for everything that you have always dreamt of. Starting from scratch, from finding you a team or club to practice with to filling your paperwork, your requirement is our command. Our specialized inhouse team reaches out to the best in the world, just to ensure you all world class facilities at your disposal.",
  "And if you are a team looking to play in India, we are the right person to hook you up with a club here for friendly.",
];

export const tourismSports = ["Cricket", "Soccer", "Rugby", "Hockey", "Basketball", "Golf"];

export const tourTypes = [
  {
    title: "Educational & Cultural tours",
    image: tourEducationalImage,
    alt: "Students posing in front of a fairytale castle on a trip",
  },
  {
    title: "Coaching Clinics & Tournaments",
    image: tourCoachingImage,
    alt: "A coach with young basketball players",
  },
  {
    title: "Corporate Tours",
    image: tourCorporateImage,
    alt: "An empty boardroom with a view",
  },
];

/** The destinations carousel of the original page, without its repeated slides. */
export const destinations = [
  destination01,
  destination02,
  destination03,
  destination04,
  destination05,
  destination06,
  destination07,
  destination08,
];
