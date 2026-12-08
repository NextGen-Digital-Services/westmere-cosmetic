import { CmsContent } from "@/lib/types";

export const SEED_CMS: CmsContent = {
  hero: {
    eyebrow: "PRO SALON SUPPLY HOUSE",
    headline: "Crafted Tools & Rituals for Every Salon Station.",
    subheadline:
      "From dual-pot wax warmers and bridal facial boxes to crisp grooming shears and daily disposables—curated in one flat-rate supply storefront.",
    primaryCtaLabel: "Shop All Supplies",
    secondaryCtaLabel: "Bulk Salon Enquiry",
    announcementText:
      "Complimentary delivery above ₹1,999 · Use code SALON10 for 10% off orders over ₹1,500 (Demo Storefront)",
  },
  testimonials: [
    {
      id: "test-1",
      label: "Bridal Parlour Partner · Demo",
      role: "Sample Studio Feedback",
      quote:
        "Having our waxing heaters, honey & rice wax tins, strips, and disposable gowns sourced from one structured catalogue saves hours every week.",
      rating: 5,
    },
    {
      id: "test-2",
      label: "Freelance Stylist · Demo",
      role: "Sample Mobile Kit Feedback",
      quote:
        "The large salon carry bag and compact organizer keep scissors, hair bands, and facial kits separated and clean between client homes.",
      rating: 5,
    },
    {
      id: "test-3",
      label: "Skin & Spa Cabin · Demo",
      role: "Sample Treatment Room Feedback",
      quote:
        "Pairing the tabletop facial steamer with pre-portioned bridal and clean-up boxes keeps treatment room prep calm and consistent.",
      rating: 5,
    },
  ],
  blogPosts: [
    {
      id: "blog-1",
      slug: "setting-up-hygienic-waxing-station",
      title: "How to Organize a Fast, Hygienic Salon Waxing Station",
      category: "Waxing Protocols",
      readTime: "4 min read",
      publishedAt: "2026-11-20",
      excerpt:
        "Pairing dual-pot warmers with single-use wooden spatulas, talc prep, and organized storage bags cuts turnaround time between bookings.",
      coverImage: "/products/product_04_professional_double_pot_waxing_heater.png",
      content: [
        "A smooth waxing appointment depends as much on workstation layout as it does on wax temperature. Keeping a dedicated double-pot waxing heater allows your technician to maintain classic honey or rice wax in one chamber while keeping stripless Brazilian hard wax beads ready in the second pot for delicate areas.",
        "Before warming begins, line the station with fresh disposable treatment bed sheets and place pre-wax talcum powder, black nitrile gloves, and a box of smooth wooden spatulas within arm's reach. Single-dip spatula discipline keeps wax pots clean across every booking.",
        "At the end of the day, store spare non-woven waxing strips, applicators, and extra tins inside a dedicated waxing kit storage bag so your treatment room resets in under five minutes.",
      ],
    },
    {
      id: "blog-2",
      slug: "pre-bridal-facial-room-checklist",
      title: "The Pre-Bridal Facial Room Checklist: Steam, Clean-Up & Glow",
      category: "Bridal Skincare",
      readTime: "5 min read",
      publishedAt: "2026-11-27",
      excerpt:
        "Sequencing tabletop facial steaming, soft lint-free tissues, and multi-step bridal facial boxes for calm, repeatable client sessions.",
      coverImage: "/products/product_28_professional_bridal_facial_kit.png",
      content: [
        "Bridal skin preparation works best when every step is pre-staged before the client enters the cabin. Seat the client in a clean disposable treatment gown and secure hairline strands using a washable stretch salon headband.",
        "Begin with gentle cleansing, then position a tabletop facial steamer at a comfortable distance to soften surface impurities without overheating sensitive skin. Keep soft salon facial tissues nearby to blot condensation cleanly.",
        "Select the facial box matched to the booking—whether Hydra Boost for parched skin, Clean-Up for express maintenance, or Bridal and Wedding Glow kits for full pre-event radiance—and follow each numbered sachet in order.",
      ],
    },
    {
      id: "blog-3",
      slug: "hair-spa-ritual-with-thermal-steam-cap",
      title: "Getting More from Hair Spa Treatments with a Thermal Steam Cap",
      category: "Hair & Spa",
      readTime: "3 min read",
      publishedAt: "2026-12-02",
      excerpt:
        "Why controlled gentle warmth helps conditioning hair spa cream leave strands softer and easier to blow-dry and style.",
      coverImage: "/products/product_06_electric_hair_spa_thermal_steam_cap.png",
      content: [
        "Deep conditioning hair spa services are among the easiest high-satisfaction add-ons in any salon menu. After shampooing and towel-blotting excess water, section the hair evenly and massage hair spa cream from mid-lengths to ends.",
        "Slip on a clean protective cap and place the electric hair spa thermal steam cap over the hair for 12 to 15 minutes. Consistent gentle warmth opens the outer cuticle slightly so conditioning emollients coat each strand evenly.",
        "Once rinsed with cool-to-lukewarm water, finish with a smooth blow-dry or sleek pass using your salon hair dryer and straightener set.",
      ],
    },
    {
      id: "blog-4",
      slug: "packing-mobile-freelance-salon-kit",
      title: "Packing a Mobile Freelance Salon Kit Without Overweight Clutter",
      category: "Kit Organization",
      readTime: "4 min read",
      publishedAt: "2026-12-05",
      excerpt:
        "Divide heavy styling electronics, manicure tools, and delicate brow scissors across structured large and small salon bags.",
      coverImage: "/products/product_01_large_professional_salon_bag.png",
      content: [
        "On-location bridal and home-service appointments leave no room for tangled cords or crushed facial boxes. Start with a large structured salon carry bag for your hair dryer, straightener, and boxed skincare kits.",
        "Keep precision stainless steel hair cutting scissors, eyebrow trimming scissors, and threading spools inside a dedicated small beauty organizer pouch so sharp blades never rub against bottles or cords.",
        "Finally, pack disposable bed sheets, gowns, nitrile gloves, and facial tissues in a sealed side sleeve to guarantee salon-grade hygiene at every client residence.",
      ],
    },
  ],
  faqs: [
    {
      id: "faq-1",
      category: "Orders & Pricing",
      question: "Are the prices shown inclusive of bulk salon discounts?",
      answer:
        "Displayed storefront prices reflect single-unit demo retail rates. Working salons, academies, and parlours ordering recurring stock can submit a request on the Bulk / Salon Enquiry page for custom tier quotes.",
    },
    {
      id: "faq-2",
      category: "Shipping & Delivery",
      question: "How does free shipping work?",
      answer:
        "Orders of ₹1,999 or more qualify automatically for complimentary Standard Shipping. Express dispatch is available at checkout for urgent salon restocks.",
    },
    {
      id: "faq-3",
      category: "Payments",
      question: "Is online payment processed live on this site?",
      answer:
        "No. This is a frontend demonstration storefront. UPI, Card, and Cash on Delivery options at checkout are simulated locally in your browser.",
    },
    {
      id: "faq-4",
      category: "Products & Care",
      question: "How should I clean the double-pot waxing heater and steam cap?",
      answer:
        "Always unplug appliances and allow them to cool completely. Wipe wax rims using a dedicated wax-solvent cloth and clean the thermal steam cap inner liner with a lightly dampened soft towel.",
    },
    {
      id: "faq-5",
      category: "Returns",
      question: "What is the return policy for consumables and equipment?",
      answer:
        "Unopened consumables and unused equipment in original packaging can be requested for return within 7 days of delivery. Opened wax tins, facial sachets, and disposable hygiene packs are non-returnable for hygiene safety.",
    },
  ],
  policies: [
    {
      slug: "shipping-returns",
      title: "Shipping & Returns Policy",
      updatedAt: "December 2026",
      sections: [
        {
          heading: "Dispatch & Delivery Windows",
          body: "Standard salon orders are simulated as packed within 24 business hours and delivered in 3–5 business days. Express orders prioritize same-day or next-morning dispatch.",
        },
        {
          heading: "Complimentary Shipping Threshold",
          body: "Orders with a cart subtotal of ₹1,999 or above qualify for free Standard Shipping across all listed Indian delivery zones.",
        },
        {
          heading: "Hygiene & Return Eligibility",
          body: "Sealed, unused appliances and unopened bags qualify for 7-day inspection returns. Opened consumables (tissues, gloves, gowns, bed sheets, opened wax tins, and facial kits) cannot be returned once unsealed.",
        },
      ],
    },
    {
      slug: "privacy",
      title: "Privacy Policy",
      updatedAt: "December 2026",
      sections: [
        {
          heading: "Local Browser Storage Only",
          body: "This frontend application stores your cart, wishlist, simulated orders, and admin configuration strictly inside your browser's localStorage. No personal information is transmitted to external servers.",
        },
        {
          heading: "Clearing Your Demo Data",
          body: "You can clear your browser site storage at any time to reset cart items, mock account details, and admin edits back to the seeded catalog defaults.",
        },
      ],
    },
    {
      slug: "terms",
      title: "Terms & Conditions",
      updatedAt: "December 2026",
      sections: [
        {
          heading: "Demonstration Storefront Notice",
          body: "All product prices, stock movements, coupon redemptions, and payment steps shown on this website are simulated for frontend evaluation and catalog preview purposes.",
        },
        {
          heading: "Professional Equipment Usage",
          body: "Electrical salon appliances such as waxing heaters, facial steamers, hair dryers, straighteners, and thermal steam caps should be operated by trained personnel following voltage and patch-test precautions.",
        },
      ],
    },
  ],
};
