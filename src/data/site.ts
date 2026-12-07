import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  X,
  type LucideIcon,
} from "lucide-react";

export const site = {
  name: "KragBuzz",
  email: "info@kragbuzz.com",
  phone: "+91 9811960396",
  phoneHref: "tel:+919811960396",
  address: "New Mandoli, New Delhi 110093",
  addressHref:
    "https://maps.google.com/?q=Plot+No-5A+New+Mandoli+Industrial+Area+New+Delhi+110093",
};

export type SocialLink = {
  name: string;
  href: string;
  icon: LucideIcon;
};

export const socialLinks: SocialLink[] = [
  { name: "Facebook", href: "https://www.facebook.com/kragbuzzsportswear/", icon: Facebook },
  { name: "X", href: "https://twitter.com/kragbuzz/", icon: X },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/kragbuzzsports",
    icon: Linkedin,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UCZSz8p48z6Xmxud2hOncA6g",
    icon: Youtube,
  },
  { name: "Instagram", href: "https://www.instagram.com/kragbuzz/", icon: Instagram },
];

/** The footer intentionally shows every network except Instagram. */
export const footerSocialLinks = socialLinks.filter((link) => link.name !== "Instagram");

export const utilityLinks = [
  { label: "Customize", href: "https://customize.kragbuzz.in" },
  { label: "Brand Shop", href: "https://kragbuzz.in/brand-shop" },
];

/** Either a link, or a group of links shown in a drop-down. Links inside this site start with "/". */
export type NavItem =
  | { label: string; href: string; children?: undefined }
  | { label: string; href?: undefined; children: { label: string; href: string }[] };

export const siteNavigation: NavItem[] = [
  {
    label: "About us",
    children: [
      { label: "About KragBuzz", href: "/about-kragbuzz" },
      { label: "Management", href: "/team" },
      { label: "Our Brands", href: "/what-we-do" },
      { label: "Infrastructure", href: "/infrastructure" },
      { label: "Mission & Vision", href: "/about-kragbuzz#mission" },
    ],
  },
  { label: "Kragbuzz Retail", href: "/kragbuzz-retail" },
  {
    label: "KragBuzz Sports",
    children: [
      { label: "About KragBuzz Sports", href: "/about-kragbuzz-sports" },
      { label: "Product Category", href: "/product-category" },
      { label: "Products", href: "/products" },
      {
        label: "Corporate Merchandise",
        href: "https://kragbuzzsports.com/corporate-merchandise/",
      },
    ],
  },
  {
    label: "KragCaps",
    children: [
      { label: "Caps & Hats", href: "/kragcaps" },
      { label: "Bag", href: "/bag" },
    ],
  },
  { label: "KragFit", href: "/kragfit" },
  { label: "SportzOclock", href: "https://sportzoclock.com/" },
  { label: "Sports Management", href: "/sports-management" },
  {
    label: "Other Ventures",
    children: [
      { label: "KB Communications", href: "/kb-communications" },
      { label: "A R Stampings", href: "/a-r-stampings" },
      { label: "Tip Top Paint Brushes", href: "/tip-top-paint-brushes" },
      {
        label: "Anju Gupta’s Art & Craft Studio",
        href: "/anju-guptas-art-and-craft-studio",
      },
    ],
  },
  { label: "Foundation For Children", href: "/foundation-for-children" },
];

export const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/about-kragbuzz" },
  { label: "What We Do", href: "/what-we-do" },
  { label: "Video", href: "/video" },
  { label: "Media", href: "/media" },
  { label: "News & Events", href: "/news-events" },
  { label: "Contact Us", href: "/contact-us" },
];

export const brandLinks = [
  { label: "KragBuzz Sports", href: "/about-kragbuzz-sports" },
  { label: "KragCaps", href: "/kragcaps" },
  { label: "KragFit", href: "/kragfit" },
  { label: "SportzOclock", href: "https://sportzoclock.com/" },
  { label: "KragBuzz Retail", href: "/kragbuzz-retail" },
  { label: "Sports Management", href: "/sports-management" },
];
