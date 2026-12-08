import { WholesaleEnquiry } from "@/lib/types";

export const SEED_ENQUIRIES: WholesaleEnquiry[] = [
  {
    id: "enq-1",
    createdAt: "2026-12-06T12:15:00.000Z",
    salonName: "Demo Beauty Lounge A",
    contactName: "Salon Manager (Demo)",
    phone: "+91 90000 20001",
    email: "buyer.a@example.com",
    city: "Chandigarh",
    monthlyBudget: "₹15,000 – ₹30,000",
    categoriesInterested: ["Waxing & Hair Removal", "Salon Consumables"],
    message:
      "Looking for monthly bulk pricing on honey wax tins, non-woven waxing strips, disposable bed sheets, and facial tissues.",
    status: "New",
  },
  {
    id: "enq-2",
    createdAt: "2026-12-04T16:40:00.000Z",
    salonName: "Demo Bridal Studio B",
    contactName: "Studio Owner (Demo)",
    phone: "+91 90000 20002",
    email: "buyer.b@example.com",
    city: "Ahmedabad",
    monthlyBudget: "₹30,000+",
    categoriesInterested: ["Facial Kits & Skin Care", "Spa Equipment"],
    message:
      "Opening a new bridal room next month and need quotes for bridal facial kits, tabletop steamers, and salon organizer bags.",
    status: "Replied",
    replyNote: "Sent introductory wholesale sheet for review.",
  },
];
