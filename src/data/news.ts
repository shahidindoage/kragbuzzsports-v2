import news01 from "../assets/news/news-01.jpeg";
import news02 from "../assets/news/news-02.jpg";
import news03 from "../assets/news/news-03.jpg";
import news04 from "../assets/news/news-04.png";
import news05 from "../assets/news/news-05.png";
import news06 from "../assets/news/news-06.jpg";
import news07 from "../assets/news/news-07.jpg";
import news08 from "../assets/news/news-08.webp";
import news09 from "../assets/news/news-09.webp";

export type NewsItem = {
  title: string;
  text: string;
  /** Link to the published article, which opens in a new tab. */
  href: string;
  image: string;
};

/** News and press releases, newest first, as on kragbuzzsports.com/news-events. */
export const newsItems: NewsItem[] = [
  {
    title: "KragBuzz Sports expands global footprint with Abu Dhabi T10 and Nepal T20 deals",
    text: "Kragbuzz Sports, one of India’s most dynamic and fastest-growing sports and athleisure brands, has just expanded its presence in international cricket leagues",
    href: "https://adgully.me/post/12740/kragbuzz-sports-expands-global-footprint-with-abu-dhabi-t10-and-nepal-t20-deals",
    image: news01,
  },
  {
    title: "Kragbuzz Sports Partners with Abu Dhabi T10 and Nepal T20 to Expand Global Presence",
    text: "Kragbuzz Sports has widened its global presence by securing major partnerships across prominent international cricket tournaments.",
    href: "https://www.indianretailer.com/brandlicense/archives/news/kragbuzz-sports-partners-abu-dhabi-t10-and-nepal-t20-expand-global-presence.n4647",
    image: news02,
  },
  {
    title: "KragBuzz Sports partners with Quetta Qavalry, Royal Champs & Deccan Gladiators in Abu Dhabi T10",
    text: "Kragbuzz Sports, a sports and athleisure brand, has partnered with Quetta Qavalry, Royal Champs & Deccan Gladiators in the Abu Dhabi T10 League.",
    href: "https://www.marcamoney.com/kragbuzz-sports-partners-with-quetta-qavalry-royal-champs-deccan-gladiators-in-abu-dhabi-t10/",
    image: news03,
  },
  {
    title: "KragBuzz Sports Expands Its Global Footprint: Partners with Abu Dhabi T10 and Nepal T20 Leagues",
    text: "Kragbuzz Sports, one of India’s most dynamic and fastest-growing sports and athleisure brands, has just expanded its presence",
    href: "https://www.passionateinmarketing.com/kragbuzz-sports-expands-its-global-footprint-partners-with-abu-dhabi-t10-and-nepal-t20-leagues/#google_vignette",
    image: news04,
  },
  {
    title: "KragBuzz Sports goes global with strategic tie-ups in Abu Dhabi T10 and Nepal T20 Leagues",
    text: "KragBuzz Sports, a fastest-growing sports and athleisure brand, has announced a significant expansion of its international footprint",
    href: "https://www.medianews4u.com/kragbuzz-sports-goes-global-with-strategic-tie-ups-in-abu-dhabi-t10-and-nepal-t20-leagues/#:~:text=Extending%20its%20global%20journey%2C%20KragBuzz,class%20gear%2C%20irrespective%20of%20geography",
    image: news05,
  },
  {
    title: "Why Tier-2 India is the New Runway for Sports and Athleisure Brands",
    text: "In recent years, India’s retail and fashion landscape has been dramatically reshaped and it’s not",
    href: "https://www.impactonnet.com/impact-stories/why-tier-2-india-is-the-new-runway-for-sports-and-athleisure-brands-12542.html",
    image: news06,
  },
  {
    title: "How Value Activewear Could Be the Next Game-Changer in India",
    text: "Here, we highlight the key strategies value activewear brands are adopting to tap into growing demand",
    href: "https://web.indiaretailing.com/how-value-activewear-could-be-the-next-gamechanger-in-india",
    image: news07,
  },
  {
    title: "Why sports athleisure is more than a fashion statement — it’s an economic opportunity",
    text: "With the athleisure market growing at a CAGR of approximately 9.3% from 2024 to 2030. In the last decade, the boundaries between fitness, fashion and performance have merged-giving birth to one of the fastest growing segments in the fashion industry.",
    href: "https://www.adgully.com/post/7811/why-sports-athleisure-is-more-than-a-fashion-statement-its-an-economic-opportunity#:~:text=In%20this%20sense%2C%20athleisure%20shows,comfort%2C%20confidence%20and%20conscious%20consumption.&text=The%20athleisure%20boom%20has%20transformed,logistics%2C%20retail%20and%20digital%20commerce",
    image: news08,
  },
  {
    title: "Empowering Young Cricketers: KragBuzz Joins Hands with Sumit Panda Cricket Academy in the UK",
    text: "KragBuzz, a leading sportswear company providing sportswear for schools, colleges, sports clubs, and sports leagues, has entered into an official clothing partnership with Sumit Panda Cricket Academy in Manchester, UK.",
    href: "https://kragbuzzsports.com/press-release/empowering-young-cricketers-kragbuzz-joins-hands-with-sumit-panda-cricket-academy-in-the-uk/",
    image: news09,
  },
];
