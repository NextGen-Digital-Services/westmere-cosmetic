import { Review } from "@/lib/types";

export const SEED_REVIEWS: Review[] = [
  {
    id: "rev-1",
    productId: "prod-04",
    productName: "Professional Double Pot Waxing Heater",
    authorLabel: "Salon Buyer · Demo Review",
    rating: 5,
    title: "Convenient dual chambers for back-to-back bookings",
    comment:
      "Keeping honey wax in one pot and Brazilian hard wax beads in the second pot cuts down waiting time between clients.",
    status: "Approved",
    isDemoSeeded: true,
    createdAt: "2026-11-28T10:00:00.000Z",
  },
  {
    id: "rev-2",
    productId: "prod-19",
    productName: "Professional Honey Wax for Hair Removal",
    authorLabel: "Parlour Stylist · Demo Review",
    rating: 5,
    title: "Even consistency when warmed",
    comment:
      "Spreads thinly with wooden spatulas and lifts cleanly with non-woven waxing strips.",
    status: "Approved",
    isDemoSeeded: true,
    createdAt: "2026-12-01T14:20:00.000Z",
  },
  {
    id: "rev-3",
    productId: "prod-28",
    productName: "Professional Bridal Facial Kit",
    authorLabel: "Bridal Makeup Studio · Demo Review",
    rating: 5,
    title: "Well-organized multi-step box",
    comment:
      "Clearly numbered steps make pre-bridal sessions straightforward for junior aestheticians.",
    status: "Approved",
    isDemoSeeded: true,
    createdAt: "2026-12-03T09:10:00.000Z",
  },
  {
    id: "rev-4",
    productId: "prod-01",
    productName: "Large Professional Salon Bag",
    authorLabel: "Freelance Artist · Demo Review",
    rating: 4,
    title: "Fits dryer, straightener, and facial boxes",
    comment:
      "Plenty of room inside for full bridal travel kits with tidy inner pockets for brushes and clips.",
    status: "Pending",
    isDemoSeeded: true,
    createdAt: "2026-12-07T18:00:00.000Z",
  },
];
