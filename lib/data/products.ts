import { CategorySlug, Product, SubTag } from "@/lib/types";

const LOWERCASE_WORDS = new Set(["for", "of", "and", "in", "on", "with"]);

/**
 * Converts a product filename such as
 * "product_06_electric_hair_spa_thermal_steam_cap.png"
 * into "Electric Hair Spa Thermal Steam Cap".
 */
export function titleFromProductFilename(filename: string): string {
  const withoutExt = filename.replace(/\.[^.]+$/, "");
  const withoutPrefix = withoutExt.replace(/^product_\d+_/, "");
  return withoutPrefix
    .split("_")
    .map((word, index) => {
      if (word === "&") return "&";
      if (word.startsWith("(") && word.length > 1) {
        return "(" + word.slice(1, 2).toUpperCase() + word.slice(2);
      }
      const lower = word.toLowerCase();
      if (index > 0 && LOWERCASE_WORDS.has(lower)) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}

export function slugFromProductFilename(filename: string): string {
  return filename
    .replace(/\.[^.]+$/, "")
    .replace(/&/g, "and")
    .replace(/[()]/g, "")
    .replace(/_+/g, "-")
    .toLowerCase();
}

interface CatalogSeedSpec {
  filename: string;
  category: CategorySlug;
  stock: number;
  unitLabel: string;
  /** Demo prices in INR — marked as Demo Pricing inside Admin only */
  mrp: number;
  price: number;
  tags: SubTag[];
  featured?: boolean;
  bestseller?: boolean;
  shortDescription: string;
  description: string;
  specs: { label: string; value: string }[];
}

const CATALOG_MANIFEST: CatalogSeedSpec[] = [
  {
    filename: "product_01_large_professional_salon_bag.png",
    category: "salon-bags-organizers",
    stock: 2,
    unitLabel: "1 Bag",
    mrp: 3299,
    price: 2499,
    tags: ["Professional", "Bestseller"],
    featured: true,
    bestseller: true,
    shortDescription:
      "Multi-compartment heavy-duty salon kit bag sized for full freelance and bridal setups.",
    description:
      "Structured large professional salon bag with divided main bay, brush pockets, and reinforced carry straps for storing dryers, waxing tools, and skincare boxes.",
    specs: [
      { label: "Format", value: "Large Professional Carry Bag" },
      { label: "Use Case", value: "Bridal & Freelance Kits" },
      { label: "Initial Stock", value: "2 Units" },
    ],
  },
  {
    filename: "product_02_professional_waxing_kit_storage_bag.png",
    category: "salon-bags-organizers",
    stock: 2,
    unitLabel: "1 Bag",
    mrp: 1899,
    price: 1399,
    tags: ["Professional"],
    featured: false,
    bestseller: false,
    shortDescription:
      "Dedicated upright organizer designed to hold wax heaters, tins, strips, and spatulas neatly.",
    description:
      "Purpose-built storage case keeping waxing tins, roll-ons, strips, and applicators separated and wipe-clean between client appointments.",
    specs: [
      { label: "Format", value: "Waxing Station Storage Bag" },
      { label: "Compartments", value: "Heater Bay + Strip Sleeves" },
      { label: "Initial Stock", value: "2 Units" },
    ],
  },
  {
    filename: "product_03_small_professional_beauty_salon_organizer_bag.png",
    category: "salon-bags-organizers",
    stock: 6,
    unitLabel: "1 Bag",
    mrp: 1299,
    price: 899,
    tags: ["Professional", "New"],
    featured: false,
    bestseller: false,
    shortDescription:
      "Compact zip organizer for brow tools, scissors, threads, bands, and touch-up essentials.",
    description:
      "Lightweight beauty station pouch tailored for daily grooming instruments, clips, and travel kits without cluttering your trolley.",
    specs: [
      { label: "Format", value: "Compact Salon Organizer" },
      { label: "Portability", value: "Trolley & Tote Friendly" },
      { label: "Initial Stock", value: "6 Units" },
    ],
  },
  {
    filename: "product_04_professional_double_pot_waxing_heater.png",
    category: "spa-equipment",
    stock: 2,
    unitLabel: "1 Unit",
    mrp: 2999,
    price: 2199,
    tags: ["Professional", "Bestseller"],
    featured: true,
    bestseller: true,
    shortDescription:
      "Dual-chamber thermostatic wax warmer for simultaneous hard bean and honey/rice wax melting.",
    description:
      "Professional double pot waxing heater with independent temperature dials, allowing stylists to keep two wax formulas ready throughout busy salon hours.",
    specs: [
      { label: "Chambers", value: "Dual Independent Pots" },
      { label: "Control", value: "Rotary Thermal Dials" },
      { label: "Initial Stock", value: "2 Units" },
    ],
  },
  {
    filename: "product_05_professional_manicure_&_pedicure_spa_kit.png",
    category: "manicure-pedicure",
    stock: 2,
    unitLabel: "1 Kit",
    mrp: 3499,
    price: 2699,
    tags: ["Professional", "Bridal"],
    featured: true,
    bestseller: false,
    shortDescription:
      "Complete salon manicure & pedicure workstation spa kit for soothing soak and prep rituals.",
    description:
      "Full salon manicure and pedicure spa setup engineered for clean soaking, exfoliation, and client comfort in bridal and express nail stations.",
    specs: [
      { label: "Service", value: "Manicure & Pedicure Spa" },
      { label: "Grade", value: "Parlour & Studio Use" },
      { label: "Initial Stock", value: "2 Kits" },
    ],
  },
  {
    filename: "product_06_electric_hair_spa_thermal_steam_cap.png",
    category: "spa-equipment",
    stock: 2,
    unitLabel: "1 Cap",
    mrp: 1199,
    price: 849,
    tags: ["Professional", "Bestseller"],
    featured: false,
    bestseller: true,
    shortDescription:
      "Gentle heated thermal cap designed to boost deep conditioning and hair spa cream absorption.",
    description:
      "Electric hair spa thermal steam cap with inner liner and controlled warmth for smooth, consistent conditioning treatments in salon or home care.",
    specs: [
      { label: "Application", value: "Deep Conditioning Hair Spa" },
      { label: "Lining", value: "Wipe-Clean Inner Liner" },
      { label: "Initial Stock", value: "2 Units" },
    ],
  },
  {
    filename: "product_07_professional_tabletop_facial_steamer.png",
    category: "spa-equipment",
    stock: 2,
    unitLabel: "1 Unit",
    mrp: 2799,
    price: 1999,
    tags: ["Professional", "Bridal"],
    featured: true,
    bestseller: true,
    shortDescription:
      "Compact tabletop facial mist steamer for opening pores prior to clean-up and bridal facials.",
    description:
      "Stable tabletop facial steamer producing an even, fine warm mist to prep skin comfortably before extraction, scrubbing, and facial masks.",
    specs: [
      { label: "Mount", value: "Countertop / Trolley Base" },
      { label: "Use Case", value: "Pre-Facial Pore Prep" },
      { label: "Initial Stock", value: "2 Units" },
    ],
  },
  {
    filename: "product_08_professional_manicure_&_pedicure_tool_kit.png",
    category: "manicure-pedicure",
    stock: 2,
    unitLabel: "1 Tool Kit",
    mrp: 1599,
    price: 1149,
    tags: ["Professional"],
    featured: false,
    bestseller: false,
    shortDescription:
      "Curated set of stainless steel nail clippers, pushers, files, and cuticle care instruments.",
    description:
      "Organized manicure and pedicure tool kit packed with essential shaping, buffing, and cuticle maintenance tools for hygienic nail services.",
    specs: [
      { label: "Material", value: "Stainless Steel & Case" },
      { label: "Service", value: "Nail Shaping & Cuticle Care" },
      { label: "Initial Stock", value: "2 Kits" },
    ],
  },
  {
    filename: "product_09_professional_manicure_&_pedicure_skincare_set.png",
    category: "manicure-pedicure",
    stock: 2,
    unitLabel: "1 Box",
    mrp: 1799,
    price: 1299,
    tags: ["Professional", "Bridal"],
    featured: false,
    bestseller: false,
    shortDescription:
      "Multi-step cleanser, scrub, massage cream, and pack formulated for hand & foot spa sessions.",
    description:
      "Boxed manicure and pedicure skincare routine delivering structured steps from soak prep through exfoliation and moisturising massage.",
    specs: [
      { label: "Pack Type", value: "Complete Routine Box" },
      { label: "Target", value: "Hands & Feet Ritual" },
      { label: "Initial Stock", value: "2 Boxes" },
    ],
  },
  {
    filename: "product_10_professional_non_woven_waxing_strips.png",
    category: "waxing-hair-removal",
    stock: 10,
    unitLabel: "1 Pack",
    mrp: 349,
    price: 229,
    tags: ["Professional", "Bestseller"],
    featured: false,
    bestseller: true,
    shortDescription:
      "Tear-resistant non-woven waxing strips engineered for clean grip with honey and rice wax.",
    description:
      "High-tensile non-woven salon waxing strips that adhere evenly without splitting during fast full-arm and leg waxing sessions.",
    specs: [
      { label: "Material", value: "Non-Woven Salon Grade" },
      { label: "Compatibility", value: "Honey, Rice & Cream Wax" },
      { label: "Initial Stock", value: "10+ Packs" },
    ],
  },
  {
    filename: "product_11_professional_wooden_waxing_spatula_applicators.png",
    category: "salon-consumables",
    stock: 2,
    unitLabel: "1 Box",
    mrp: 299,
    price: 199,
    tags: ["Professional"],
    featured: false,
    bestseller: false,
    shortDescription:
      "Smooth-edged disposable wooden wax applicators for hygienic single-dip spreading.",
    description:
      "Splinter-free wooden waxing spatulas boxed for clean portioning and smooth, even wax application across delicate and broad areas.",
    specs: [
      { label: "Material", value: "Smooth Birch Wood" },
      { label: "Hygiene", value: "Single-Use Disposable" },
      { label: "Initial Stock", value: "2 Boxes" },
    ],
  },
  {
    filename: "product_12_professional_black_nitrile_salon_gloves.png",
    category: "salon-consumables",
    stock: 2,
    unitLabel: "1 Box",
    mrp: 699,
    price: 499,
    tags: ["Professional"],
    featured: false,
    bestseller: false,
    shortDescription:
      "Powder-free black nitrile gloves offering tactile grip for colouring, waxing, and facials.",
    description:
      "Ambidextrous black nitrile salon gloves designed to resist hair dye stains and wax tack while preserving finger sensitivity.",
    specs: [
      { label: "Material", value: "Powder-Free Nitrile" },
      { label: "Colour", value: "Matte Salon Black" },
      { label: "Initial Stock", value: "2 Boxes" },
    ],
  },
  {
    filename: "product_13_professional_salon_talcum_powder.png",
    category: "waxing-hair-removal",
    stock: 2,
    unitLabel: "1 Bottle",
    mrp: 399,
    price: 279,
    tags: ["Professional"],
    featured: false,
    bestseller: false,
    shortDescription:
      "Fine-milled pre-waxing talcum powder to absorb surface moisture before hair removal.",
    description:
      "Silky salon talcum powder formulated to keep skin dry and comfortable before waxing or threading services.",
    specs: [
      { label: "Pack", value: "Dispenser Bottle" },
      { label: "Use", value: "Pre-Wax & Threading Prep" },
      { label: "Initial Stock", value: "2 Bottles" },
    ],
  },
  {
    filename: "product_14_professional_salon_hair_spa_cream.png",
    category: "hair-care-styling-tools",
    stock: 2,
    unitLabel: "1 Bottle / Jar",
    mrp: 899,
    price: 649,
    tags: ["Professional", "Bestseller"],
    featured: false,
    bestseller: false,
    shortDescription:
      "Rich conditioning hair spa cream tailored for scalp massage and thermal steam cap rituals.",
    description:
      "Creamy salon hair spa treatment designed to pair seamlessly with thermal steam caps to leave hair soft and manageable.",
    specs: [
      { label: "Pairing", value: "Thermal Steam Cap Ready" },
      { label: "Texture", value: "Rich Conditioning Cream" },
      { label: "Initial Stock", value: "2 Bottles" },
    ],
  },
  {
    filename: "product_15_disposable_salon_treatment_bed_sheets.png",
    category: "salon-consumables",
    stock: 6,
    unitLabel: "1 Packet",
    mrp: 549,
    price: 399,
    tags: ["Professional"],
    featured: false,
    bestseller: false,
    shortDescription:
      "Hygienic non-woven disposable bed sheets for facial, waxing, and spa treatment couches.",
    description:
      "Soft breathable single-use salon bed sheets packed for quick room turnover and reliable client hygiene.",
    specs: [
      { label: "Fit", value: "Standard Treatment Beds" },
      { label: "Material", value: "Soft Non-Woven Fabric" },
      { label: "Initial Stock", value: "6 Packets" },
    ],
  },
  {
    filename: "product_16_disposable_beauty_salon_treatment_gown.png",
    category: "salon-consumables",
    stock: 6,
    unitLabel: "1 Packet",
    mrp: 599,
    price: 429,
    tags: ["Professional", "Bridal"],
    featured: false,
    bestseller: false,
    shortDescription:
      "Lightweight disposable salon treatment gowns for facial, body spa, and waxing appointments.",
    description:
      "Individually folded salon client gowns offering comfortable coverage while protecting client garments during spa and facial services.",
    specs: [
      { label: "Style", value: "Disposable Client Gown" },
      { label: "Use Case", value: "Facials & Spa Rituals" },
      { label: "Initial Stock", value: "6 Packets" },
    ],
  },
  {
    filename: "product_17_professional_salon_facial_tissues.png",
    category: "salon-consumables",
    stock: 12,
    unitLabel: "1 Packet",
    mrp: 249,
    price: 169,
    tags: ["Professional", "Bestseller"],
    featured: false,
    bestseller: true,
    shortDescription:
      "Ultra-soft absorbent facial tissues tailored for delicate skin blotting during clean-ups.",
    description:
      "Lint-free salon facial tissue packets crafted for gentle wiping of cleansers, masks, and steam moisture without irritating skin.",
    specs: [
      { label: "Texture", value: "Soft & Lint-Free" },
      { label: "Use Case", value: "Facial & Makeup Stations" },
      { label: "Initial Stock", value: "12 Packets" },
    ],
  },
  {
    filename: "product_18_professional_rice_wax_for_hair_removal.png",
    category: "waxing-hair-removal",
    stock: 10,
    unitLabel: "1 Tin",
    mrp: 499,
    price: 349,
    tags: ["Professional", "New"],
    featured: true,
    bestseller: true,
    shortDescription:
      "Creamy rice-infused salon wax engineered for smooth spreading and gentle hair removal.",
    description:
      "Professional rice wax formulated to melt evenly in single or double pot warmers for clean pull with minimal redness.",
    specs: [
      { label: "Base", value: "Rice Extract Formulation" },
      { label: "Removal", value: "Used with Non-Woven Strips" },
      { label: "Initial Stock", value: "10 Units" },
    ],
  },
  {
    filename: "product_19_professional_honey_wax_for_hair_removal.png",
    category: "waxing-hair-removal",
    stock: 10,
    unitLabel: "1 Tin",
    mrp: 449,
    price: 319,
    tags: ["Professional", "Bestseller"],
    featured: true,
    bestseller: true,
    shortDescription:
      "Classic golden honey salon wax offering reliable grip for everyday arm and leg waxing.",
    description:
      "Trusted professional honey wax delivering steady viscosity, easy spreadability, and smooth hair removal across all regular waxing bookings.",
    specs: [
      { label: "Base", value: "Golden Honey Formula" },
      { label: "Removal", value: "Used with Waxing Strips" },
      { label: "Initial Stock", value: "10 Units" },
    ],
  },
  {
    filename: "product_20_professional_brazilian_hard_wax_beads.png",
    category: "waxing-hair-removal",
    stock: 6,
    unitLabel: "1 Packet",
    mrp: 699,
    price: 499,
    tags: ["Professional", "Bestseller"],
    featured: true,
    bestseller: true,
    shortDescription:
      "Stripless hard wax beads formulated to shrink-wrap coarse hair on sensitive zones.",
    description:
      "Flexible Brazilian hard wax beads that melt cleanly in wax warmers and peel off directly without strips for precise facial, underarm, and bikini waxing.",
    specs: [
      { label: "Type", value: "Stripless Hard Wax Beads" },
      { label: "Zone", value: "Face, Underarm & Sensitive" },
      { label: "Initial Stock", value: "6 Packets" },
    ],
  },
  {
    filename: "product_21_professional_eyebrow_threading_thread_box.png",
    category: "scissors-grooming-tools",
    stock: 1,
    unitLabel: "1 Box",
    mrp: 399,
    price: 279,
    tags: ["Professional"],
    featured: false,
    bestseller: false,
    shortDescription:
      "Smooth cotton threading spool box offering high tensile strength and crisp brow shaping.",
    description:
      "Salon eyebrow threading box designed for consistent glide and low breakage during precision brow and upper-lip threading.",
    specs: [
      { label: "Material", value: "Twisted Cotton Thread" },
      { label: "Service", value: "Eyebrow & Facial Threading" },
      { label: "Initial Stock", value: "1 Box" },
    ],
  },
  {
    filename: "product_22_professional_stainless_steel_hair_cutting_scissors.png",
    category: "scissors-grooming-tools",
    stock: 1,
    unitLabel: "1 Pair",
    mrp: 1199,
    price: 849,
    tags: ["Professional"],
    featured: false,
    bestseller: false,
    shortDescription:
      "Balanced stainless steel hair cutting shears with ergonomic finger rest for clean snips.",
    description:
      "Precision salon hair cutting scissors offering smooth blade tension and crisp edge alignment for trimming, layering, and fringe work.",
    specs: [
      { label: "Blade", value: "Tempered Stainless Steel" },
      { label: "Design", value: "Ergonomic Finger Rest" },
      { label: "Initial Stock", value: "1 Unit" },
    ],
  },
  {
    filename: "product_23_professional_eyebrow_trimming_scissors.png",
    category: "scissors-grooming-tools",
    stock: 2,
    unitLabel: "1 Pair",
    mrp: 499,
    price: 349,
    tags: ["Professional"],
    featured: false,
    bestseller: false,
    shortDescription:
      "Fine-pointed grooming scissors calibrated for accurate eyebrow and lash-strip trimming.",
    description:
      "Compact stainless steel eyebrow trimming scissors providing clear sightlines and controlled precision around the brow arch.",
    specs: [
      { label: "Tip", value: "Fine Precision Point" },
      { label: "Use Case", value: "Brow & Detail Grooming" },
      { label: "Initial Stock", value: "2 Units" },
    ],
  },
  {
    filename: "product_24_professional_salon_hair_bands_(set_of_6).png",
    category: "hair-care-styling-tools",
    stock: 6,
    unitLabel: "Set of 6",
    mrp: 399,
    price: 269,
    tags: ["Professional", "New"],
    featured: false,
    bestseller: false,
    shortDescription:
      "Soft stretch salon headbands (set of 6) to hold hair cleanly back during facials and makeup.",
    description:
      "Washable multi-pack of 6 salon hair bands designed to keep hair comfortably away from the forehead during cleansing, steaming, and bridal prep.",
    specs: [
      { label: "Pack Size", value: "6 Pieces" },
      { label: "Use Case", value: "Facials & Makeup Prep" },
      { label: "Initial Stock", value: "6 Sets" },
    ],
  },
  {
    filename: "product_25_professional_hair_straightener_&_hair_dryer_set.png",
    category: "hair-care-styling-tools",
    stock: 2,
    unitLabel: "1 Combo Set",
    mrp: 3999,
    price: 2999,
    tags: ["Professional", "Bridal", "Bestseller"],
    featured: true,
    bestseller: true,
    shortDescription:
      "Dual-tool salon styling set pairing a sleek ceramic straightener with a high-airflow dryer.",
    description:
      "Complete hair styling combo combining blow-dry volume control and sleek flat-iron finishing for everyday salon appointments and bridal styling.",
    specs: [
      { label: "Includes", value: "Hair Dryer + Straightener" },
      { label: "Ideal For", value: "Salon & Bridal Styling" },
      { label: "Initial Stock", value: "2 Sets" },
    ],
  },
  {
    filename: "product_26_professional_hydra_boost_facial_kit.png",
    category: "facial-kits-skin-care",
    stock: 1,
    unitLabel: "1 Box",
    mrp: 1499,
    price: 1099,
    tags: ["Professional", "New"],
    featured: true,
    bestseller: false,
    shortDescription:
      "Hydra Boost salon facial box (FYC series) tailored for moisture-replenishing skin rituals.",
    description:
      "Multi-step Hydra Boost facial kit curated for parlour routines focused on hydration, soft exfoliation, and post-steam skin comfort.",
    specs: [
      { label: "Series", value: "FYC Hydra Boost · 1 Box" },
      { label: "Skin Ritual", value: "Deep Hydration Facial" },
      { label: "Initial Stock", value: "1 Box" },
    ],
  },
  {
    filename: "product_27_professional_wedding_glow_facial_kit.png",
    category: "facial-kits-skin-care",
    stock: 1,
    unitLabel: "1 Box",
    mrp: 1799,
    price: 1349,
    tags: ["Bridal", "Professional"],
    featured: true,
    bestseller: false,
    shortDescription:
      "Wedding Glow facial box (FYC series) structured for pre-event and bridal skincare sessions.",
    description:
      "Step-by-step Wedding Glow facial kit designed to prepare skin cleanly before bridal makeup or festive occasions.",
    specs: [
      { label: "Series", value: "FYC Wedding Glow · 1 Box" },
      { label: "Occasion", value: "Bridal & Pre-Event" },
      { label: "Initial Stock", value: "1 Box" },
    ],
  },
  {
    filename: "product_28_professional_bridal_facial_kit.png",
    category: "facial-kits-skin-care",
    stock: 1,
    unitLabel: "1 Box",
    mrp: 2499,
    price: 1899,
    tags: ["Bridal", "Bestseller"],
    featured: true,
    bestseller: true,
    shortDescription:
      "Signature Bridal Facial Kit (O3 series) boxed for complete multi-phase parlour radiance care.",
    description:
      "Salon-grade O3 Bridal facial kit organized in numbered treatment sachets/jars for thorough cleansing, massage, and glow finishing.",
    specs: [
      { label: "Series", value: "O3 Bridal Series · 1 Box" },
      { label: "Service", value: "Full Bridal Facial" },
      { label: "Initial Stock", value: "1 Box" },
    ],
  },
  {
    filename: "product_29_professional_bridal_facial_skincare_kit.png",
    category: "facial-kits-skin-care",
    stock: 1,
    unitLabel: "1 Box",
    mrp: 1899,
    price: 1449,
    tags: ["Bridal", "Professional"],
    featured: true,
    bestseller: false,
    shortDescription:
      "Aroma Bridal facial skincare kit crafted for calming, aromatic pre-wedding salon treatments.",
    description:
      "Aroma Bridal facial kit providing gentle botanical-inspired cleansing, toning, massage cream, and mask steps for bridal packages.",
    specs: [
      { label: "Series", value: "Aroma Bridal · 1 Box" },
      { label: "Service", value: "Aromatic Bridal Care" },
      { label: "Initial Stock", value: "1 Box" },
    ],
  },
  {
    filename: "product_30_professional_fruit_facial_kit.png",
    category: "facial-kits-skin-care",
    stock: 1,
    unitLabel: "1 Box",
    mrp: 1199,
    price: 899,
    tags: ["Professional"],
    featured: false,
    bestseller: false,
    shortDescription:
      "Aroma Fruit facial kit designed for refreshing everyday salon clean-ups and brightening care.",
    description:
      "Complete Aroma Fruit facial box suitable for regular client facials, combining gentle fruit-extract steps from cleanser through peel-off or cream mask.",
    specs: [
      { label: "Series", value: "Aroma Fruit · 1 Box" },
      { label: "Service", value: "Refreshing Salon Facial" },
      { label: "Initial Stock", value: "1 Box" },
    ],
  },
  {
    filename: "product_31_professional_clean_up_facial_kit.png",
    category: "facial-kits-skin-care",
    stock: 1,
    unitLabel: "1 Box",
    mrp: 1399,
    price: 1049,
    tags: ["Professional", "Bestseller"],
    featured: false,
    bestseller: true,
    shortDescription:
      "O3 Clean-Up facial box engineered for crisp express pore-clearing and daily maintenance.",
    description:
      "Compact O3 Clean-Up kit organized for 30-minute salon appointments focused on surface purification, blackhead prep, and balanced hydration.",
    specs: [
      { label: "Series", value: "O3 Clean-Up · 1 Box" },
      { label: "Service", value: "Express Clean-Up" },
      { label: "Initial Stock", value: "1 Box" },
    ],
  },
  {
    filename: "product_32_professional_skin_glow_facial_kit.png",
    category: "facial-kits-skin-care",
    stock: 1,
    unitLabel: "1 Box",
    mrp: 1499,
    price: 1129,
    tags: ["Professional", "New"],
    featured: false,
    bestseller: false,
    shortDescription:
      "Aroma Skin Glow facial kit box for luminous salon finishing across routine skin bookings.",
    description:
      "Aroma Skin Glow facial kit designed to refresh dull-looking skin through balanced cleansing, polishing scrub, massage cream, and soothing mask.",
    specs: [
      { label: "Series", value: "Aroma Skin Glow · 1 Box" },
      { label: "Service", value: "Glow & Polish Facial" },
      { label: "Initial Stock", value: "1 Box" },
    ],
  },
];

export const SEED_PRODUCTS: Product[] = CATALOG_MANIFEST.map((item, idx) => {
  const serial = idx + 1;
  const serialStr = String(serial).padStart(2, "0");
  const name = titleFromProductFilename(item.filename);
  const slug = slugFromProductFilename(item.filename);
  const imagePath = `/products/${item.filename}`;
  return {
    id: `prod-${serialStr}`,
    serial,
    sku: `SLN-${serialStr}0`,
    slug,
    name,
    shortDescription: item.shortDescription,
    description: item.description,
    category: item.category,
    tags: item.tags,
    mrp: item.mrp,
    price: item.price,
    stock: item.stock,
    lowStockThreshold: 2,
    image: imagePath,
    gallery: [imagePath],
    status: "Active",
    featured: Boolean(item.featured),
    bestseller: Boolean(item.bestseller),
    variants: [
      {
        id: `var-${serialStr}-std`,
        label: item.unitLabel,
        skuSuffix: "STD",
        priceDelta: 0,
        stock: item.stock,
      },
    ],
    specs: item.specs,
    seoTitle: `${name} | Professional Salon Supply`,
    seoDescription: item.shortDescription,
    unitLabel: item.unitLabel,
    createdAt: "2026-11-15T10:00:00.000Z",
  };
});
