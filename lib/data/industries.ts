export type IndustryBadgeIcon =
  | "shield"
  | "satellite"
  | "weight"
  | "cold"
  | "clock"
  | "container"
  | "escort";

export type IndustryBadge = {
  icon: IndustryBadgeIcon;
  label: string;
};

export type Industry = {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  narrative: string;
  tagline: string;
  image: string;
  mobileImage?: string;
  imageAlt: string;
  focal: string;
  stats: string[];
  badges: IndustryBadge[];
  cta: { label: string; href: string };
};

export const INDUSTRIES: Industry[] = [
  {
    id: "mining-minerals",
    title: "Mining & Minerals",
    description:
      "Coordination of minerals, coal, metals, mining commodities, and related bulk materials safely and compliantly.",
    icon: "gem",
    category: "Bulk & Extractives",
    narrative:
      "Heavy haulage for minerals, coal and metals across Southern and Central Africa's most demanding corridors. Every bulk movement is planned around payload security, compliance and measured turnaround times, from open-pit to processing plant or port.",
    image: "/images/sectors/mining-minerals.webp",
    mobileImage: "/images/sectors/mining-minerals_mobile.webp",
    imageAlt:
      "Placeholder illustration of a haul truck loaded with ore at an open-pit mine, marked as a temporary staging asset",
    focal: "58% 62%",
    tagline:
      "Heavy-haul minerals and coal with 34t payload capacity, GPS telemetry and SADC customs clearance.",
    stats: [
      "Fleet payload up to 34t",
      "End-to-end GPS telemetry",
      "Cross-border customs clearance",
    ],
    badges: [
      { icon: "shield", label: "SADC Border Pre-Cleared" },
      { icon: "weight", label: "Heavy Haulage 34-Ton Rated" },
    ],
    cta: { label: "Explore Mining Fleet", href: "#contact" },
  },
  {
    id: "agriculture",
    title: "Agriculture",
    description:
      "Transportation for agricultural products, grains, cereals, fertilisers, and essential agricultural inputs.",
    icon: "sprout",
    category: "Agri & Perishables",
    narrative:
      "Grain, cereals, fertiliser and refrigerated cargo moved in step with seasonal harvests. Hoppers and temp-controlled reefers protect product quality from farm gate to silo, mill or export point along established cross-border agro-corridors.",
    image: "/images/sectors/agriculture.webp",
    mobileImage: "/images/sectors/agriculture_mobile.webp",
    imageAlt:
      "Placeholder illustration of a grain hopper truck beside field rows and silos, marked as a temporary staging asset",
    focal: "50% 58%",
    tagline:
      "Grain, cereals and fertiliser moved in reefers and hoppers along cross-border agro corridors.",
    stats: [
      "Reefer & hopper capacity",
      "Seasonal surge fleet access",
      "Cross-border agro corridors",
    ],
    badges: [
      { icon: "cold", label: "Temp Monitored: 4°C" },
      { icon: "clock", label: "Harvest Surge Fleet Ready" },
    ],
    cta: { label: "Request Corridor Rates", href: "#contact" },
  },
  {
    id: "construction",
    title: "Construction & Infrastructure",
    description:
      "Moving cement, building materials, construction supplies, and related structural products to site.",
    icon: "hard-hat",
    category: "Projects & Site Logistics",
    narrative:
      "Cement, structural materials and building supplies delivered to urban sites and remote mega-projects alike. Flatbeds, cement tankers and site-ready vehicles keep programme schedules moving from first delivery to final pour.",
    image: "/images/sectors/cargo.webp",
    mobileImage: "/images/sectors/cargo_mobile.webp",
    imageAlt:
      "Placeholder illustration of a tower crane and cement tanker at a construction site, marked as a temporary staging asset",
    focal: "62% 60%",
    tagline:
      "Cement and building materials delivered to site with load-rated tankers and scheduled delivery windows.",
    stats: [
      "Cement tanker capability",
      "Remote site delivery",
      "Mega-project supply lines",
    ],
    badges: [
      { icon: "weight", label: "Load Rated to 34 Tons" },
      { icon: "clock", label: "Site Delivery Windows" },
    ],
    cta: { label: "Book Route Assessment", href: "#contact" },
  },
  {
    id: "project-cargo",
    title: "Project & Specialised Cargo",
    description:
      "Cargo requiring particular vehicle configurations, unique handling arrangements, or specific transportation requirements.",
    icon: "train-front",
    category: "Specialised Freight",
    narrative:
      "Out-of-gauge freight and abnormal loads engineered move-by-move. Route surveys, escort vehicles and bespoke vehicle configurations get impossible dimensions to site — safely, legally and on programme.",
    image: "/images/sectors/project-cargo.webp",
    mobileImage: "/images/sectors/project-cargo_mobile.webp",
    imageAlt:
      "Placeholder illustration of a low-loader carrying an out-of-gauge beam with escort vehicles, marked as a temporary staging asset",
    focal: "64% 64%",
    tagline:
      "Out-of-gauge project cargo engineered move-by-move with route surveys, escorts and bespoke vehicle configurations.",
    stats: [
      "OOG & abnormal-load routing",
      "Escort vehicle coordination",
      "Bespoke vehicle configurations",
    ],
    badges: [
      { icon: "shield", label: "Route Survey Approved" },
      { icon: "escort", label: "Escort Convoy Equipped" },
    ],
    cta: { label: "Request Engineering Review", href: "#contact" },
  },
];
