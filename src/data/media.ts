import media01 from "../assets/media/media-01.avif";
import media02 from "../assets/media/media-02.jpg";
import media03 from "../assets/media/media-03.jpg";
import media04 from "../assets/media/media-04.png";
import media05 from "../assets/media/media-05.jpg";
import media06 from "../assets/media/media-06.png";
import media07 from "../assets/media/media-07.webp";
import media08 from "../assets/media/media-08.webp";
import media09 from "../assets/media/media-09.png";
import media10 from "../assets/media/media-10.jpg";
import media11 from "../assets/media/media-11.png";
import media12 from "../assets/media/media-12.avif";
import media13 from "../assets/media/media-13.webp";
import media14 from "../assets/media/media-14.jpg";
import media15 from "../assets/media/media-15.webp";
import media16 from "../assets/media/media-16.avif";
import media17 from "../assets/media/media-17.avif";
import media18 from "../assets/media/media-18.webp";
import media19 from "../assets/media/media-19.jpg";
import media20 from "../assets/media/media-20.jpeg";
import media21 from "../assets/media/media-21.avif";
import media22 from "../assets/media/media-22.avif";
import media23 from "../assets/media/media-23.png";
import media24 from "../assets/media/media-24.avif";
import media25 from "../assets/media/media-25.webp";
import media26 from "../assets/media/media-26.jpeg";
import media27 from "../assets/media/media-27.webp";
import media28 from "../assets/media/media-28.webp";
import media29 from "../assets/media/media-29.jpg";
import media30 from "../assets/media/media-30.jpg";
import media31 from "../assets/media/media-31.jpg";
import media32 from "../assets/media/media-32.jpg";
import media33 from "../assets/media/media-33.png";
import media34 from "../assets/media/media-34.jpg";
import media35 from "../assets/media/media-35.webp";
import media36 from "../assets/media/media-36.png";
import media37 from "../assets/media/media-37.webp";
import media38 from "../assets/media/media-38.webp";
import media39 from "../assets/media/media-39.webp";
import media40 from "../assets/media/media-40.webp";
import media41 from "../assets/media/media-41.webp";
import media42 from "../assets/media/media-42.webp";
import media43 from "../assets/media/media-43.webp";
import media44 from "../assets/media/media-44.webp";
import media45 from "../assets/media/media-45.webp";
import media46 from "../assets/media/media-46.webp";
import media47 from "../assets/media/media-47.png";

export const mediaIntro: string[] = [
  "From inspiring stories of sportsmanship to entrepreneurial milestones, Arjun Gupta’s journey has been featured across various media platforms. This section captures the interviews, features, podcasts, and visual highlights that showcase his evolution as a cricketer, founder, and thought leader. Whether it’s his vision for youth in sports, his ventures like Sportzoclock and Kragbuzz, or his global collaborations—each appearance reflects a story of passion, purpose, and progress.",
  "Explore moments from his public journey—covered by digital publications, TV segments, and event platforms that continue to amplify his voice and impact.",
];

export type MediaItem = {
  title: string;
  /** Month of the coverage; the last cards on the original page carry no date. */
  month?: string;
  text: string;
  /** Link to the published article, which opens in a new tab. */
  href: string;
  image: string;
};

/** Press coverage and features, in the order used on kragbuzzsports.com/media. */
export const mediaItems: MediaItem[] = [
  {
    title: "From gym runs to weekend getaways: Why versatile bags are becoming travel and everyday essentials.",
    month: "June 2026",
    text: "Nowadays, travelling is not something just for holidays anymore, it has now become a part of our lives: from morning workouts, weekend getaways, or even sudden short trips. In fact, India’s luggage and bags market is estimated to generate over $16 billion (INR1.3 lakh crore) in revenue by 2025, growing at a steady pace each year.",
    href: "https://timesofindia.indiatimes.com/life-style/travel/things-to-do/from-gym-runs-to-weekend-getaways-why-versatile-bags-are-becoming-travel-and-everyday-essentials/articleshow/131343600.cms",
    image: media01,
  },
  {
    title: "KragBuzz Sports named official kit partner of Shrachi Rarh Tigers for Bengal T20 League S3",
    month: "June 2026",
    text: "KragBuzz Sports has been named the Official Kit Partner of Shrachi Rarh Tigers for Season 3 of the Bengal T20 League. As part of the partnership, KragBuzz Sports will design and supply the team’s official match-day jerseys, training apparel and performance kits for the upcoming season.",
    href: "https://mediabrief.com/kragbuzz-sports-named-official-kit-partner-of-shrachi-rarh-tigers-for-bengal-t20-league-s3/",
    image: media02,
  },
  {
    title: "KragBuzz Sports to Supply Team Kits for Shrachi Rarh Tigers in Bengal T20 League",
    month: "June 2026",
    text: "Sportswear and athleisure brand KragBuzz Sports has been named the Official Kit Partner of Shrachi Rarh Tigers for Season 3 of the Bengal T20 League. Under the partnership, the company will design and supply the franchise’s official match-day jerseys, training apparel, and performance kits for the upcoming season.",
    href: "https://www.indianretailer.com/brandlicense/archives/news/kragbuzz-sports-supply-team-kits-shrachi-rarh-tigers-bengal-t20-league.n5484",
    image: media03,
  },
  {
    title: "Athleisure in India is clearly moving from being just a lifestyle choice to a performance-driven category: Arjun Gupta, Kragbuzz Sports",
    month: "May 2026",
    text: "At a time when India’s athleisure market is largely dominated by fashion-first and global legacy brands, Kragbuzz Sports is carving a sharply differentiated path, one that is deeply rooted in performance, athlete insight, and global ambition.",
    href: "https://www.medianews4u.com/athleisure-in-india-is-clearly-moving-from-being-just-a-lifestyle-choice-to-a-performance-driven-category-arjun-gupta-kragbuzz-sports/",
    image: media04,
  },
  {
    title: "KragBuzz Sports named ‘Official Clothing and Jersey’ partner for EUT20 Belgium",
    month: "May 2026",
    text: "KragBuzz Sports has been officially announced as the Official Clothing and Jersey Partner for EUT20 Belgium. As part of this association, KragBuzz will design and supply the official match-day jerseys and training kits for all participating teams in the upcoming tournament.",
    href: "https://mediabrief.com/kragbuzz-sports-named-jersey-partner-for-eut20-belgium/",
    image: media05,
  },
  {
    title: "Exclusive | Comfort is the new cool: How Athleisure is redefining Indian fashion",
    month: "May 2026",
    text: "In an exclusive piece for MediaBrief, Arjun Gupta, Founder and CEO of KragBuzz Sports, writes about the rapid rise of athleisure in India, the growing influence of Gen Z and millennials on fashion choices, and how comfort-driven apparel is redefining everyday style.",
    href: "https://mediabrief.com/exclusive-how-athleisure-is-redefining-indian-fashion/",
    image: media06,
  },
  {
    title: "From Factory Floor to Consumer Mindset: The Hidden Role of Manufacturing in Athleisure Brand Growth",
    month: "April 2026",
    text: "The rise of athleisure has quietly reshaped the global fashion industry and India is no exception. What began as functional sportswear has now become everyday fashion with consumers choosing outfits that combine comfort, performance, versatility for gym, travel, and daily wear. Athleisure today reflects a clear lifestyle shift.",
    href: "https://textilevaluechain.in/from-factory-floor-to-consumer-mindset-the-hidden-role-of-manufacturing-in-athleisure-brand-growth-",
    image: media07,
  },
  {
    title: "From Runs To Revenue: IPL Franchises Redefine Sports Business In India",
    month: "April 2026",
    text: "In a landmark development for Indian sports, two Indian Premier League (IPL) franchises, Royal Challengers Bengaluru (RCB) and Rajasthan Royals (RR), were sold this year for a combined total exceeding Rs 31,490 crore (USD 3.41 billion).",
    href: "https://www.businessworld.in/article/from-runs-to-revenue-ipl-franchises-redefine-sports-business-in-india-600859",
    image: media08,
  },
  {
    title: "KragBuzz Retail Celebrates 2nd Store Anniversary with Mega In-Store Sports Sale in Noida",
    month: "April 2026",
    text: "New Delhi, India – April 18, 2026: KragBuzz Retail has announced a special in-store sale to mark the second anniversary of its Noida store.",
    href: "https://www.passionateinmarketing.com/noida-biggest-sports-sale-kragbuzz-2nd-anniversary/",
    image: media09,
  },
  {
    title: "KragBuzz joins Punjab De Sher as Official Jersey Partner for Celebrity Cricket League 2026",
    month: "February 2026",
    text: "KragBuzz Sports, a sports and athleisure brand, has been announced as the Official Jersey Partner of Punjab De Sher for the upcoming Celebrity Cricket League (CCL) 2026.",
    href: "https://www.marcamoney.com/kragbuzz-joins-punjab-de-sher-as-official-jersey-partner-for-celebrity-cricket-league-2026/",
    image: media10,
  },
  {
    title: "KragBuzz Sports backs Namibia’s Loftie Eaton and Zane Green with gear for T20 World Cup 2026",
    month: "March 2026",
    text: "Mumbai: KragBuzz Sports, an Indian cricket gear and athleisure brand, has sponsored protective gear for Loftie Eaton and Zane Green of the Namibia national cricket team during the ICC Men’s T20 World Cup 2026, currently being held in India.",
    href: "https://www.medianews4u.com/kragbuzz-sports-backs-namibias-loftie-eaton-and-zane-green-with-gear-for-t20-world-cup-2026/",
    image: media11,
  },
  {
    title: "Sport meets style, how elevated athleisure is defining spring/summer 2026",
    month: "March 2026",
    text: "For Spring/Summer 2026, elevated athleisure proves that performance and style can coexist effortlessly. Athleisure has matured into a refined style language where comfort and modern aesthetics coexist.",
    href: "https://www.medianews4u.com/kragbuzz-sports-backs-namibias-loftie-eaton-and-zane-green-with-gear-for-t20-world-cup-2026/",
    image: media12,
  },
  {
    title: "Income Tax Slab, Budget 2026: No Tax Slab Change, ITR 1 And 2 Revision Deadline Extended Till March 31",
    month: "February 2026",
    text: "Income Tax Slab, Budget 2026 Live Updates: Finance Minister Nirmala Sitharaman on Sunday presented the Union Budget 2026, keeping income tax rates and slabs unchanged following last year's major tax reforms.",
    href: "https://www.thedailyjagran.com/business/income-tax-slab-budget-2026-live-updates-new-tax-regime-expectations-for-tax-payers-deduction-exemptions-latest-news-lb-30000092",
    image: media13,
  },
  {
    title: "KragBuzz Sports Named Official Jersey Partner of Punjab De Sher for CCL 2026",
    month: "February 2026",
    text: "KragBuzz Sports has been announced as the Official Jersey Partner of Punjab De Sher for the upcoming Celebrity Cricket League (CCL) 2026. As part of the association, the brand will design and supply the official playing jerseys for the team throughout the tournament.",
    href: "https://www.indianretailer.com/brandlicense/archives/news/kragbuzz-sports-named-official-jersey-partner-punjab-de-sher-ccl-2026.n4949",
    image: media14,
  },
  {
    title: "KragBuzz Announced as Official Jersey Partner of Punjab De Sher for Celebrity Cricket League 2026",
    month: "February 2026",
    text: "New Delhi, India – February 3, 2026: KragBuzz Sports, one of India’s fastest-growing sports and athleisure brands, has been officially announced as the Official Jersey Partner of Punjab De Sher for the upcoming Celebrity Cricket League (CCL) 2026",
    href: "https://www.passionateinmarketing.com/kragbuzz-announced-as-official-jersey-partner-of-punjab-de-sher-for-celebrity-cricket-league-2026/#:~:text=New%20Delhi%2C%20India%20%E2%80%93%20February%203,Cricket%20League%20(CCL)%202026.",
    image: media15,
  },
  {
    title: "Budget 2026 Expectations Highlights: Will Nirmala Sitharaman open her purse to boost growth? What industries want",
    month: "January 2026",
    text: "Union Finance Minister Nirmala Sitharaman is set to present the Budget 2026 on 1 February, Lok Sabha Speaker Om Birla confirmed on Monday. This is the first time the Union Budget is being presented on a Sunday.",
    href: "https://www.livemint.com/budget/expectations/budget-2026-expectations-live-nirmala-sitharaman-open-purse-boost-growth-what-industries-want-budget-today-11768359681965.html",
    image: media16,
  },
  {
    title: "Budget 2026: बजट से पहले सुशील केडिया ने खोला मुनाफे का गुप्त मंत्र!",
    month: "January 2026",
    text: "बजट का समय निवेश के लिए जितना रोमांचक होता है, उतना ही चुनौतीपूर्ण भी. इस वीडियो में मार्केट एक्सपर्ट सुशील केडिया ने स्पष्ट किया है",
    href: "https://hindi.news18.com/news/business/latest-budget-2026-live-news-expectations-income-tax-middle-class-benefits-real-estate-housing-finance-sectorwise-details-livenews-ws-el-10086932.html",
    image: media17,
  },
  {
    title: "Aam Budget 2026 LIVE: बजट आप पर डालेगा क्‍या असर, विकास को देगा कितनी गति, जानिए सबकुछ",
    month: "February 2026",
    text: "वित्त मंत्री निर्मला सीतारमण ने रविवार को संसद में बजट 2026-27 पेश किया. 53.5 लाख करोड़ रुपये का यह बजट देश हर वर्ग को ध्‍यान में रखकर पेश किया गया है.",
    href: "https://hindi.news18.com/news/business/latest-aam-budget-2026-27-live-updates-nirmala-sitharaman-budget-speech-highlights-income-tax-slabs-change-taxation-gold-silver-price-rail-budget-new-vande-bharat-amrit-bharat-bullet-train-livenews-ws-kl-10127871.html",
    image: media18,
  },
  {
    title: "Kragbuzz announced as Official Clothing Partner for Delhi University & Jamia Millia Islamia sports teams 2025",
    month: "December 2025",
    text: "As part of this collaboration, Kragbuzz will supply premium official team apparel across multiple sports categories for both universities.",
    href: "https://www.marcamoney.com/kragbuzz-announced-as-official-clothing-partner-for-delhi-university-jamia-millia-islamia-sports-teams-2025/",
    image: media19,
  },
  {
    title: "Kragbuzz Teams Up with DU & Jamia Millia Islamia for Official Sports Apparel",
    month: "December 2025",
    text: "Athleisure brand Kragbuzz Sports has been officially appointed as the Clothing Partner for two of the country’s most renowned educational institutions—Delhi University and Jamia Millia Islamia. Under this partnership, the brand will provide premium official team apparel across a range of sports categories for both universities.",
    href: "https://www.indianretailer.com/brandlicense/archives/news/kragbuzz-teams-delhi-university-jamia-millia-islamia-official-sports-apparel.n4736",
    image: media20,
  },
  {
    title: "Gen Z's New Style Code : Where Comfort, Mobility, And Minimalism Lead",
    month: "January 2026",
    text: "Gen Z is reshaping fashion with comfort-first clothing, minimalist design, and everyday athleisure that fits fast-moving, flexible lifestyles without sacrificing style.",
    href: "https://news.abplive.com/lifestyle/gen-z-s-new-style-code-where-comfort-mobility-and-minimalism-lead-1820899",
    image: media21,
  },
  {
    title: "Festive cheer lights up growth prospects for lesser-known D2C startups",
    month: "October 2025",
    text: "The ongoing festival season is shaping up to be a big opportunity for lesser-known, home-grown direct-to-consumer (D2C) brands in the country to grow their visibility and win new customers.",
    href: "https://www.business-standard.com/amp/industry/news/festive-cheer-lights-up-growth-prospects-for-small-d2c-startups-125101900603_1.html",
    image: media22,
  },
  {
    title: "Kragbuzz named official clothing partner for DU & JMI Sports Teams 2025",
    month: "October 2025",
    text: "Kragbuzz Sports, one of the fastest-growing athleisure brands in India has been officially announced as the Clothing Partner for two of the country’s most prestigious institutions -Delhi University and Jamia Millia Islamia University.",
    href: "https://www.adgully.com/post/9944/kragbuzz-named-official-clothing-partner-for-du-jmi-sports-teams-2025",
    image: media20,
  },
  {
    title: "Kragbuzz Announced as Official Clothing Partner for Delhi University & Jamia Millia Islamia Sports Teams 2025",
    month: "December 2025",
    text: "Delhi, India – December 9, 2025: Kragbuzz Sports, one of the fastest-growing athleisure brands in India has been officially announced as the Clothing Partner for two of the country’s most prestigious institutions -Delhi University and Jamia Millia Islamia University.",
    href: "https://www.passionateinmarketing.com/kragbuzz-announced-as-official-clothing-partner-for-delhi-university-jamia-millia-islamia-sports-teams-2025/",
    image: media23,
  },
  {
    title: "Luggage, looks, and life lessons: The new era of global travel",
    month: "August 2025",
    text: "Whether we want to admit it or not, on several occasions many of us have secretly browsed through travel photos of friends and relatives and have mentally mapped their social and financial status based on the places they have visited and the kind of luggage they have flaunted.",
    href: "https://timesofindia.indiatimes.com/life-style/travel/luggage-looks-and-life-lessons-the-new-era-of-global-travel/articleshow/123146133.cms",
    image: media24,
  },
  {
    title: "Athleisure in 2025: Style, sustainability, and smart fabrics leading the way",
    month: "September 2025",
    text: "In just a decade, athleisure has evolved from gym wear doubling as casual clothing to a mainstream lifestyle staple. Globally, the market is expected to grow from US $358 billion in 2023 to US $663 billion by 2030, with a CAGR of 9.3% Grand View Research.",
    href: "https://www.adgully.com/post/5825/athleisure-in-2025-style-sustainability-and-smart-fabrics-leading-the-way",
    image: media25,
  },
  {
    title: "Kragbuzz named official clothing partner for Uttarakhand Premier League 2025",
    month: "September 2025",
    text: "Kragbuzz Sports, one of the fastest-growing athleisure brands in India has been announced as the official clothing partner of the Uttarakhand Premier League 2025.",
    href: "https://www.adgully.com/post/6969/kragbuzz-named-official-clothing-partner-for-uttarakhand-premier-league-2025",
    image: media26,
  },
  {
    title: "Thoughtful Father's Day Gifts: Ideas for Every Kind of Dad",
    month: "June 2025",
    text: "Celebrate Father’s Day with gifts that reflect your dad’s unique personality and passions. Whether he’s sporty, stylish, health-focused, or effortlessly cool, these thoughtful picks from trusted brands like KragBuzz, Nike, boAt, Beardo, and Puma offer the perfect blend of function, style, and sentiment.",
    href: "https://www.thehansindia.com/life-style/thoughtful-fathers-day-gifts-ideas-for-every-kind-of-dad-979731",
    image: media27,
  },
  {
    title: "Aspiration Meets Access: What’s Fueling India’s Sportswear Boom Beyond the Metros",
    month: "July 2025",
    text: "Authored by Arjun Gupta , Founder & CEO, KragBuzz Sports Until a few years ago, the image of athleisure in India was tightly tied to metropolitan elements: young professionals running in urban parks or influencers impressed to show their branded sportswear wardrobes on Instagram.",
    href: "https://www.adgully.com/post/4209/aspiration-meets-access-whats-fueling-indias-sportswear-boom-beyond-the-metros",
    image: media28,
  },
  {
    title: "Thoughtful Raksha Bandhan Gifts Your Sibling Will Love | Handpicked Finds From Indian Brands",
    month: "August 2025",
    text: "Raksha Bandhan is more than a ritual, it's a feeling. It’s about that silent understanding between siblings, the shared childhood memories, the teasing, the late-night talks, and the unspoken support. And while no gift can truly capture all of that, the act of choosing one still matters.",
    href: "https://startuptalky.com/raksha-bandhan-gifting-guide-indian-brands/",
    image: media29,
  },
  {
    title: "Summer 101: Sports Essentials You Can't Step Out Without",
    month: "April 2025",
    text: "Your ultimate guide to summer sports gear that keeps you cool, protected, and performance-ready under the sun.",
    href: "https://www.news18.com/lifestyle/summer-101-sports-essentials-you-cant-step-out-without-9313663.html",
    image: media30,
  },
  {
    title: "From Local to Global: The Rise of Online Sports Communities and Their Retail Impact",
    month: "May 2025",
    text: "In this article, Arjun Gupta, CEO, KragBuzz Sports, delves deep into the rise of online sports communities has revolutionized fan interaction and transformed sports retail through influencers, e-commerce, mobile apps, and global engagement, driving trends, sales, and brand strategies worldwide.",
    href: "https://www.medianews4u.com/from-local-to-global-the-rise-of-online-sports-communities-and-their-retail-impact/",
    image: media25,
  },
  {
    title: "Beyond the Big Brands: The Rise of Indian Players in the INR 50,000 Crore Athleisure Market",
    month: "June 2025",
    text: "In this article, Arjun Gupta, Founder & CEO of KragBuzz Sports, emphasizes that in-house manufacturing gives Indian athleisure brands a competitive edge—enabling faster delivery, better quality control, and agile design tailored to local needs..",
    href: "https://www.medianews4u.com/beyond-the-big-brands-the-rise-of-indian-players-in-the-inr-50000-crore-athleisure-market/",
    image: media31,
  },
  {
    title: "The Rise of Experience-Driven Retail: How Physical Stores Are Adapting to New Consumer Expectations",
    month: "March 2025",
    text: "The Indian retail landscape is changing fast, with traditional stores repositioning into experience formats to match changing customer aspirations.",
    href: "https://www.indianretailer.com/article/retail-business/consumer-behavior/rise-experience-driven-retail-how-physical-stores-are",
    image: media32,
  },
  {
    title: "KragBuzz is about empowering people to perform at their best",
    month: "April 2025",
    text: "KragBuzz Sports is a premium Indian athleisure brand founded by former cricketer Arjun Gupta. Backed by over nine years of industry experience, the brand merges style, comfort, and performance.",
    href: "https://www.fibre2fashion.com/interviews/industry-speak/kragbuzz-sports/arjun-gupta/14114/",
    image: media28,
  },
  {
    title: "BT Picks: Kragbuzz DD Backpack Full Review",
    month: "April 2025",
    text: "The Kragbuzz DD Backpack blends comfort, functionality, and style for people constantly on the move. Read the full review.",
    href: "https://www.bombaytimes.com/bt-picks/bt-picks-kragbuzz-dd-backpack-full-review/1744103198844",
    image: media33,
  },
  {
    title: "The Budget and the Economy: Insights and Analysis",
    month: "February 2025",
    text: "A collection of expert and public reactions to the latest budget announcement, covering key policies and potential impacts.",
    href: "https://cxotoday.com/corner-office/the-budget-and-the-economy-insights-and-analysis/",
    image: media34,
  },
  {
    title: "Stock Market on 31 January 2025 | Share Market Highlights - Find here all the updates related to Sensex, Nifty, BSE, NSE, share prices and Indian stock markets for 31st January 2025",
    month: "February 2025",
    text: "Businessman broker Analyzing finance data graphs and reports on screen for investment purposes for trading graph of stock market | Photo Credit: Pichsakul Promrungsee",
    href: "https://www.thehindubusinessline.com/markets/stock-market-highlights-31-january-2025/article69159379.ece",
    image: media35,
  },
  {
    title: "ICC Champions Trophy 2025: India Win The Ultimate Rivalry, Cricket Fans Celebrate India's Win |NewsX",
    month: "February 2025",
    text: "India clinches victory in the ultimate cricket rivalry at the ICC Champions Trophy 2025! Fans erupt in celebration as Team India delivers a stunning performance",
    href: "https://youtu.be/c4dXsYiryys?si=YecdVV0YExiTB-wf",
    image: media36,
  },
  {
    title: "KragBuzz Sports expands global footprint with Abu Dhabi T10 and Nepal T20 deals",
    text: "KragBuzz Sports expands global footprint with Abu Dhabi T10 and Nepal T20 deals",
    href: "https://adgully.me/post/12740/kragbuzz-sports-expands-global-footprint-with-abu-dhabi-t10-and-nepal-t20-deals",
    image: media37,
  },
  {
    title: "Kragbuzz Sports Partners with Abu Dhabi T10 and Nepal T20 to Expand Global Presence",
    text: "Kragbuzz Sports has widened its global presence by securing major partnerships across prominent international cricket tournaments.",
    href: "https://www.indianretailer.com/brandlicense/archives/news/kragbuzz-sports-partners-abu-dhabi-t10-and-nepal-t20-expand-global-presence.n4647",
    image: media37,
  },
  {
    title: "KragBuzz Sports partners with Quetta Qavalry, Royal Champs & Deccan Gladiators in Abu Dhabi T10",
    text: "Kragbuzz Sports, a sports and athleisure brand, has partnered with Quetta Qavalry, Royal Champs & Deccan Gladiators in the Abu Dhabi T10 League.",
    href: "https://www.marcamoney.com/kragbuzz-sports-partners-with-quetta-qavalry-royal-champs-deccan-gladiators-in-abu-dhabi-t10/",
    image: media38,
  },
  {
    title: "KragBuzz Sports Expands Its Global Footprint: Partners with Abu Dhabi T10 and Nepal T20 Leagues",
    text: "Kragbuzz Sports, one of India’s most dynamic and fastest-growing sports and athleisure brands, has just expanded its presence",
    href: "https://www.passionateinmarketing.com/kragbuzz-sports-expands-its-global-footprint-partners-with-abu-dhabi-t10-and-nepal-t20-leagues/#google_vignette",
    image: media39,
  },
  {
    title: "KragBuzz Sports goes global with strategic tie-ups in Abu Dhabi T10 and Nepal T20 Leagues",
    text: "KragBuzz Sports, a fastest-growing sports and athleisure brand, has announced a significant expansion of its international footprint",
    href: "https://www.medianews4u.com/kragbuzz-sports-goes-global-with-strategic-tie-ups-in-abu-dhabi-t10-and-nepal-t20-leagues/#:~:text=Extending%20its%20global%20journey%2C%20KragBuzz,class%20gear%2C%20irrespective%20of%20geography",
    image: media37,
  },
  {
    title: "Why Tier-2 India is the New Runway for Sports and Athleisure Brands",
    text: "In recent years, India’s retail and fashion landscape has been dramatically reshaped and it’s not",
    href: "https://www.impactonnet.com/impact-stories/why-tier-2-india-is-the-new-runway-for-sports-and-athleisure-brands-12542.html",
    image: media28,
  },
  {
    title: "How Value Activewear Could Be the Next Game-Changer in India",
    text: "Here, we highlight the key strategies value activewear brands are adopting to tap into growing demand",
    href: "https://www.passionateinmarketing.com/kragbuzz-sports-expands-its-global-footprint-partners-with-abu-dhabi-t10-and-nepal-t20-leagues/#google_vignette",
    image: media40,
  },
  {
    title: "Empowering Young Cricketers: KragBuzz Joins Hands with Sumit Panda Cricket Academy in the UK",
    text: "KragBuzz, a leading sportswear company providing sportswear for schools, colleges, sports clubs, and sports leagues, has entered into an official clothing partnership with Sumit Panda Cricket Academy in Manchester, UK.",
    href: "https://www.medianews4u.com/kragbuzz-sports-goes-global-with-strategic-tie-ups-in-abu-dhabi-t10-and-nepal-t20-leagues/#:~:text=Extending%20its%20global%20journey%2C%20KragBuzz,class%20gear%2C%20irrespective%20of%20geography",
    image: media41,
  },
  {
    title: "Why sports athleisure is more than a fashion statement — it’s an economic opportunity",
    text: "With the athleisure market growing at a CAGR of approximately 9.3% from 2024 to 2030. In the last decade, the boundaries between fitness, fashion and performance have merged-giving birth to one of the fastest growing segments in the fashion industry.",
    href: "https://www.impactonnet.com/impact-stories/why-tier-2-india-is-the-new-runway-for-sports-and-athleisure-brands-12542.html",
    image: media07,
  },
  {
    title: "Arjun Gupta – The Livery of Dreams",
    text: "Rebel Thriver once said, “when writing the story of your life, don’t let anyone else hold the pen.” Today we discover and learn about an individual who did precisely that. Arjun Gupta, a young idealistic individual.",
    href: "https://hatkestory.com/arjun-gupta-the-livery-of-dreams/",
    image: media25,
  },
  {
    title: "Kragbuzz| Platform For Customised Sportswear",
    text: "It is important to think big, take baby steps every day, because that’s how you can achieve anything in life. Consistency is the key”. Arjun Gupta, Founder of Kragbuzz in an exclusive interview with Startup Story Media.",
    href: "https://startupstorymedia.com/kragbuzz/",
    image: media42,
  },
  {
    title: "Cricketer turned entrepreneur Arjun Gupta’s tale of not giving up:The KragBuzz Story",
    text: "There is an endearing charm about common men persevering and constantly aiming to break new grounds on the path to success. Former cricketer turned entrepreneur, Arjun Gupta’s story charters a similar path of an honest endeavour.",
    href: "https://startupreporter.in/cricketer-turned-entrepreneur-arjun-guptas-tale-of-not-giving-upthe-kragbuzz-story/",
    image: media43,
  },
  {
    title: "Kragbuzz Sports: The Rise of a Sports Clothing Empire – Arjun Gupta",
    text: "Arjun Gupta is a young and ambitious sports enthusiast who took his love for the game and turned it into a thriving business. Arjun’s journey in sports began in his school days at Modern School Delhi where he excelled in cricket.",
    href: "https://entrepreneurstoday.in/kragbuzz-sports-the-rise-of-a-sports-clothing-empire-arjun-gupta-in-conversation-with-entrepreneurs-today/#google_vignette",
    image: media44,
  },
  {
    title: "लक्षिता की गेंद पर स्टंप हुए दिल्ली के पूर्व विकेटकीपर अर्जुन",
    text: "दिल्ली के पूर्व विकेटकीपर और क्रैगबज स्पोर्ट्स के संस्थापक अर्जुन गुप्ता दिल्ली की लेखिका लक्षिता मित्तल की गेंद पर स्टंप हो गए हैं। कोरोना के समय के बीच अर्जुन और लक्षिता की गुरुग्राम में एक छोटे समारोह में सगाई हो गयी।अर्जुन 2004 से दिल्ली की विभिन्न आयु वर्ग की टीमों से खेले थे और 2017 में सीनियर दिल्ली टीम का हिस्सा थे। वह क्रैगबज स्पोर्ट्स के संस्थापक हैं।",
    href: "https://sajwansports.com/former-delhi-wicketkeeper-arjun-gupta-tied-in-marriage/",
    image: media45,
  },
  {
    title: "Sportswear Brand “Kragbuzz Sports” Expanding Its Horizons In Global Market",
    text: "Dreams might not always progress linearly, no matter however much we want them to. Yet, to keep dreaming is essential, and there is something fundamentally beautiful about reimagining ways to stay connected to the thing",
    href: "https://sportzoclock.com/kragbuzz-sports-it-is-only-just-getting-started/",
    image: media46,
  },
  {
    title: "Kragbuzz eyeing global market; collaborates with International clubs",
    text: "Kragbuzz, the comprehensive one stop shop for sports apparel is going global with their sports apparel franchise and collaborating with international clubs and sports associations for franchise in Africa, US and Canada.",
    href: "https://aninews.in/news/business/business/kragbuzz-eyeing-global-market-collaborates-with-international-clubs-and-sports-associations20210611114039/",
    image: media47,
  },
];
