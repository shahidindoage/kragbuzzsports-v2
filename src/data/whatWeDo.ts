import kragbuzz from "../assets/what-we-do/kragbuzz.jpg";
import kragbuzzSports from "../assets/what-we-do/kragbuzz-sports.jpg";
import kragbuzzRetail from "../assets/what-we-do/kragbuzz-retail.jpg";
import kragcaps from "../assets/what-we-do/kragcaps.jpg";
import kragfit from "../assets/what-we-do/kragfit.jpg";
import kragbuzzSportsManagement from "../assets/what-we-do/kragbuzz-sports-management.jpg";
import kragbuzzMerchandise from "../assets/what-we-do/kragbuzz-merchandise.jpg";
import sportzOClock from "../assets/what-we-do/sportz-o-clock.jpg";
import kbCommunication from "../assets/what-we-do/kb-communication.jpg";
import arAthleticoRoyaal from "../assets/what-we-do/ar-athletico-royaal.jpg";
import cascadesIndia from "../assets/what-we-do/cascades-india.jpg";
import kragbuzzFoundation from "../assets/what-we-do/kragbuzz-foundation.jpg";
import stampings from "../assets/what-we-do/stampings.jpg";
import theCreatory from "../assets/what-we-do/the-creatory.jpg";
import orangeApparels from "../assets/what-we-do/orange-apparels.jpg";
import arjunGupta from "../assets/what-we-do/arjun-gupta.jpg";
import anjuArtCraftStudio from "../assets/what-we-do/anju-art-craft-studio.jpg";
import tipTopPaintBrush from "../assets/what-we-do/tip-top-paint-brush.jpg";

/** Social profile links of one brand, by network. */
export type SocialProfiles = {
  facebook: string;
  x: string;
  linkedin: string;
  instagram: string;
};

export type WhatWeDoItem = {
  title: string;
  logo: string;
  description: string;
  socials: SocialProfiles;
};

/** Brands and ventures listed on the What we do page, in the order used on kragbuzzsports.com. */
export const whatWeDoItems: WhatWeDoItem[] = [
  {
    title: "Kragbuzz",
    logo: kragbuzz,
    socials: { facebook: "#", x: "#", linkedin: "#", instagram: "#" },
    description: "Kragbuzz is a sportswear and lifestyle brand known for its high-quality athletic apparel and accessories. It offers a wide range of products, including jerseys, t-shirts, tracksuits, and sports equipment, catering to various sports like cricket, football, and fitness activities. Kragbuzz emphasizes performance, comfort, and style, using advanced fabrics and designs. The brand also provides customization services for teams and individuals. With a strong online presence and global reach, Kragbuzz aims to empower athletes and fitness enthusiasts by delivering premium, affordable sportswear.",
  },
  {
    title: "Kragbuzz Sports",
    logo: kragbuzzSports,
    socials: { facebook: "#", x: "#", linkedin: "#", instagram: "#" },
    description: "Kragbuzz Sports is a premium sportswear and equipment brand committed to high-performance apparel for athletes and fitness enthusiasts. Specializing in jerseys, t-shirts, tracksuits, and gear for cricket, football, and fitness, Kragbuzz emphasizes comfort, durability, and innovation. Utilizing advanced fabrics and modern designs, it enhances athletic performance. The brand also offers customization for teams and individuals. With a growing global presence, Kragbuzz delivers top-quality sportswear at competitive prices, ensuring excellence in every product and customer satisfaction.",
  },
  {
    title: "Kragbuzz Retail",
    logo: kragbuzzRetail,
    socials: { facebook: "#", x: "#", linkedin: "#", instagram: "#" },
    description: "Kragbuzz Retail is a top destination for premium sportswear, fitness apparel, and accessories, catering to athletes and sports enthusiasts. Specializing in jerseys, t-shirts, tracksuits, and sports gear, the brand prioritizes comfort, style, and performance. With high-quality fabrics and innovative designs, Kragbuzz ensures durability for cricket, football, and fitness training. Offering customization services, a strong online and offline presence, and competitive prices, Kragbuzz Retail redefines sports retail with quality, innovation, and affordability.",
  },
  {
    title: "Kragcaps",
    logo: kragcaps,
    socials: { facebook: "#", x: "#", linkedin: "#", instagram: "#" },
    description: "Kragcaps offers a wide range of sports headgear, combining style, comfort, and performance. From caps to specialized headwear, our collection is designed for athletes and sports enthusiasts, using quality materials for durability and breathability. Catering to various sports like cricket, football, and outdoor training, Kragcaps ensures the perfect fit for every need. With customizable options, athletes can personalize their gear for a unique touch. Elevate your game with Kragcaps—where style meets functionality.",
  },
  {
    title: "Kragfit",
    logo: kragfit,
    socials: { facebook: "#", x: "#", linkedin: "#", instagram: "#" },
    description: "Kragfit was created to provide free access to fitness content, helping people monitor and maintain their wellness. From workout videos to healthy recipes, Kragfit caters to beginners and advanced fitness enthusiasts alike. Covering HIIT, yoga, strength training, and cardio, our content suits both active individuals and those working out at home. With expert-led fitness regimes, wellness tips, and personalized guidance, we strive to offer value-added insights from top trainers, yoga gurus, and nutritionists, making fitness accessible, enjoyable, and effective for all, anytime and anywhere.",
  },
  {
    title: "Kragbuzz Sports Management",
    logo: kragbuzzSportsManagement,
    socials: { facebook: "#", x: "#", linkedin: "#", instagram: "#" },
    description: "Kragbuzz Sports Management excels in organizing premier sporting events, athlete representation, and strategic sports planning. From tournaments and leagues to player scouting and sponsorships, we ensure seamless execution with professional expertise. Leveraging a strong industry network, we provide career guidance, training resources, and brand collaborations. By connecting talent with opportunities, Kragbuzz Sports Management strengthens the sports ecosystem, empowering athletes and organizations to achieve excellence.",
  },
  {
    title: "Kragbuzz Merchandise",
    logo: kragbuzzMerchandise,
    socials: { facebook: "#", x: "#", linkedin: "#", instagram: "#" },
    description: "Kragbuzz Merchandise offers premium sports-inspired apparel, accessories, and collectibles for athletes and fans alike. From stylish t-shirts and hoodies to caps and customized gear, we blend quality, comfort, and trend-driven designs. Each product reflects a passion for sports, perfect for everyday wear or game-day excitement. With customization options, teams and individuals can personalize their gear. Combining innovation and affordability, Kragbuzz Merchandise delivers high-quality products to showcase your sports spirit in style, both on and off the field, while celebrating athleticism.",
  },
  {
    title: "Sportz O Clock",
    logo: sportzOClock,
    socials: { facebook: "#", x: "#", linkedin: "#", instagram: "#" },
    description: "Sportz O Clock, a digital media initiative by Kragbuzz, provides in-depth insights into legendary sports personalities worldwide. Discover their journeys, successes, and career highs. Our platform aims to be a premier sports news destination, covering everything from grassroots athletics to the Olympics and beyond. With a commitment to comprehensive sports coverage, we bring stories that inspire and inform, keeping you updated on the latest in the world of sports, from breaking news to major events, delivering engaging content daily to sports enthusiasts everywhere, globally.",
  },
  {
    title: "KB Communication",
    logo: kbCommunication,
    socials: { facebook: "#", x: "#", linkedin: "#", instagram: "#" },
    description: "KB Communication is a dynamic branding and marketing solutions provider specializing in strategic communication, digital marketing, and public relations. We help businesses build a strong brand presence through innovative campaigns, content creation, and social media management. With expertise in corporate branding, media relations, and storytelling, we tailor solutions to diverse business needs. Combining innovation with market insights, KB Communication delivers impactful strategies that drive growth, awareness, and lasting brand success, fostering meaningful connections with audiences.",
  },
  {
    title: "AR Athletico Royaal Pvt. Ltd",
    logo: arAthleticoRoyaal,
    socials: { facebook: "#", x: "#", linkedin: "#", instagram: "#" },
    description: "AR Athletico Royaal Pvt. Ltd. is a leading sports and lifestyle brand offering high-quality athletic apparel, equipment, and management services. Focused on innovation and performance, the company provides a range of products designed for various sports, ensuring durability, comfort, and style. In addition to sportswear, AR Athletico Royaal specializes in athlete management, event coordination, and sponsorship solutions, connecting talent with opportunities and empowering athletes and organizations to reach their fullest potential, both on and off the field, driving success and growth.",
  },
  {
    title: "Cascades India",
    logo: cascadesIndia,
    socials: { facebook: "#", x: "#", linkedin: "#", instagram: "#" },
    description: "Cascades India is a leading provider of sustainable packaging and waste management solutions. Specializing in eco-friendly materials, the company focuses on reducing environmental impact through innovative recycling and sustainable designs. Offering paper-based packaging, cardboard, and corrugated materials, it serves industries like food, retail, and logistics. Committed to sustainability, Cascades India delivers high-quality, eco-conscious solutions that help businesses lower their carbon footprint, reduce waste, and contribute to a cleaner planet for future generations.",
  },
  {
    title: "Kragbuzz Foundation for Children",
    logo: kragbuzzFoundation,
    socials: { facebook: "#", x: "#", linkedin: "#", instagram: "#" },
    description: "Kragbuzz Foundation for Children is a non-profit organization dedicated to empowering underprivileged children through education, healthcare, and sports. The foundation provides scholarships, school supplies, and access to extracurricular activities, working to improve the lives of children from marginalized communities. It also organizes health camps and sports events to promote well-being and personal development. With a vision to create a brighter future, the foundation strives to make a lasting impact through compassion, support, community outreach, and partnerships.",
  },
  {
    title: "Stampings",
    logo: stampings,
    socials: { facebook: "#", x: "#", linkedin: "#", instagram: "#" },
    description: "Stampings is a specialized manufacturing process that produces high-quality stamped metal components for industries like automotive, electronics, and consumer goods. Using advanced machinery and techniques, Stampings ensures precision and durability in every part. The process shapes metal sheets through cutting, bending, and pressing to create complex parts with exceptional accuracy. Committed to innovation and quality, Stampings offers tailored solutions, delivering reliable, cost-effective components that enhance product performance, reliability, durability, and efficiency.",
  },
  {
    title: "The Creatory",
    logo: theCreatory,
    socials: { facebook: "#", x: "#", linkedin: "#", instagram: "#" },
    description: "The Creatory is a creative agency focused on delivering innovative solutions across branding, design, and digital marketing. Specializing in unique brand identities, The Creatory helps businesses connect with their audience through compelling visuals, engaging content, and strategic campaigns. Services include logo design, website development, social media management, and advertising. With a team of skilled professionals, The Creatory brings fresh ideas to life, helping brands stand out, grow, thrive, excel, and make a lasting impact in a competitive market, achieving long-term success.",
  },
  {
    title: "Orange Apparels & Accessories",
    logo: orangeApparels,
    socials: { facebook: "#", x: "#", linkedin: "#", instagram: "#" },
    description: "Orange Apparels & Accessories is a vibrant fashion brand offering stylish, high-quality clothing and accessories for men, women, and children. Focused on trendy designs, comfort, and durability, the brand offers everything from casual wear to formal attire, along with accessories like bags, hats, and scarves. Combining contemporary fashion with timeless pieces, Orange Apparels & Accessories ensures every product meets high standards, making it the go-to choice for fashionable, practical wardrobe essentials.",
  },
  {
    title: "Arjun Gupta",
    logo: arjunGupta,
    socials: { facebook: "#", x: "#", linkedin: "#", instagram: "#" },
    description: "Arjun Gupta is a dynamic entrepreneur and visionary leader, known for his expertise in business strategy, innovation, and leadership. Passionate about driving growth, Arjun has built a reputation for identifying new market opportunities and developing effective solutions across industries. His leadership focuses on sustainability, technology, and long-term value creation. Committed to excellence and social impact, Arjun inspires organizations to achieve their goals with integrity and a forward-thinking approach.",
  },
  {
    title: "Anju’s Art & Craft Studio",
    logo: anjuArtCraftStudio,
    socials: { facebook: "#", x: "#", linkedin: "#", instagram: "#" },
    description: "Anju’s Art & Craft Studio is a creative space dedicated to nurturing artistic expression through a variety of art and craft activities. Offering personalized workshops for all ages, the studio specializes in painting, pottery, embroidery, and other handmade crafts. It encourages creativity and skill development, helping individuals discover their artistic talents in a supportive environment. With a focus on quality materials and techniques, the studio provides an inspiring atmosphere for art lovers to explore their passion and create unique pieces.",
  },
  {
    title: "Tip-Top Paint Brush",
    logo: tipTopPaintBrush,
    socials: { facebook: "#", x: "#", linkedin: "#", instagram: "#" },
    description: "Tip-Top Paint Brush is a leading brand offering high-quality paintbrushes designed for precision, durability, and smooth application. Specializing in a wide range of brushes for various techniques, the brand caters to professionals and DIY enthusiasts. From fine detail brushes to heavy-duty options, Tip-Top ensures each product is crafted with premium bristles and ergonomic handles for comfort. Ideal for home improvement, art projects, and industrial use, Tip-Top delivers consistent, flawless results with every stroke.",
  },
];
