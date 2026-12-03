export type EquipmentItem = { name: string; slug: string };

const BULK_ITEMS: EquipmentItem[] = [
  { name: "Induction Flat Range", slug: "commercial-induction-cooktop" },
  { name: "Induction Frying Pan", slug: "induction-oil-fry-kadai-wok" },
  { name: "Induction Hot Plate", slug: "commercial-induction-hot-plate" },
  { name: "Induction Bratt Pan", slug: "commercial-induction-bratt-pan" },
  { name: "Induction Boiling Pan", slug: "commercial-induction-boiling-pan" },
  { name: "Induction Multi-Food Steamer", slug: "commercial-induction-multi-food-steamer" },
];

const WOK_ITEMS: EquipmentItem[] = [
  { name: "Induction Chinese Range", slug: "commercial-induction-chinese-wok" },
  { name: "Induction Four-Zone Range", slug: "four-zone-commercial-induction-range" },
  { name: "Induction Live Kadai", slug: "live-counter-kadai-wok" },
  { name: "Induction Two-Zone Range", slug: "dual-zone-burner-range" },
  { name: "Tabletop Frying Pan", slug: "induction-tabletop-inbuilt-kadai" },
  { name: "Tabletop Hot Plate", slug: "induction-tabletop-hot-plate" },
];

const TABLETOP_ITEMS: EquipmentItem[] = [
  { name: "Tabletop Cook Wok", slug: "induction-tabletop-wok" },
  { name: "Tabletop Flat Range", slug: "induction-tabletop-cooktop" },
  { name: "Tabletop Idli Steamer", slug: "induction-tabletop-idli-steamer" },
  { name: "Tabletop Deep Fat Fryer", slug: "induction-tabletop-deep-fat-fryer" },
  { name: "Drop-in Buffet Warmer", slug: "induction-drop-in-buffet-warmer" },
  { name: "Tabletop Duo Zone Cooktop", slug: "induction-tabletop-dual-zone-cooktop-wok" },
];

export const EQUIPMENT_GROUPS = [
  {
    id: "bulk-cooking",
    title: "Everyday & Bulk Cooking",
    description: "Flat ranges, frying pans, hot plates, bratt pans, boiling pans and steamers.",
    items: BULK_ITEMS,
  },
  {
    id: "wok-ranges",
    title: "Wok Ranges & Custom Stations",
    description: "Commercial wok stations, custom cooklines and tabletop cooking.",
    items: WOK_ITEMS,
  },
  {
    id: "tabletop-buffet",
    title: "Tabletop & Buffet Service",
    description: "Countertop cooking, batch steaming, frying and buffet service.",
    items: TABLETOP_ITEMS,
  },
];
