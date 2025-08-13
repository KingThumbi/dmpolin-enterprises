// src/data/branchesData.ts

export interface Branch {
  id: number;
  name: string;
  description?: string;
  phoneNumbers: string[];
  email?: string;
  website: string;
  href: string;
  themeColor?: string;
}

export const branches: Branch[] = [
  {
    id: 1,
    name: "Cyprus Safaris",
    description: "Unforgettable safari and travel experiences.",
    phoneNumbers: ["+254 798 882040", "+254 714 495120", "+254 700 912362"],
    email: "info@cyprussafaris.com",
    website: "https://www.cyprussafaris.com",
    href: "/branches/cyprus-safaris",
    themeColor: "yellow",
  },
  {
    id:2,
    name: "Dmpolin Connect",
    description: "Innovative IT and connectivity solutions.",
    phoneNumbers: ["+254 780 912362", "+254 739 912362"],
    email: "info@dmpolinconnect.co.ke",
    website: "https://www.dmpolinconnect.co.ke",
    href: "/branches/dmpolin-connect",
    themeColor: "indigo",
  },
  {
    id:3,
    name: "Hapa Kule Tours",
    description: "Tour and travel services across Kenya.",
    phoneNumbers: ["+254 708 182560"],
    email: "info@hapakuletours.co.ke",
    website: "https://www.hapakuletours.co.ke",
    href: "/branches/hapa-kule-tours",
    themeColor: "orange",
  },
  {
    id: 4,
    name: "Dimples Pharmacy",
    description: "Accessible healthcare with multiple branches.",
    phoneNumbers: [
      "+254 700 912362 (Office)",
      "+254 733 912362 (Roysambu)",
      "+254 731 399399 (Carwash)",
      "+254 708 744280 (Deliverance)",
    ],
    email: "info@dimplespharmacy.co.ke",
    website: "https://www.dimplespharmacy.co.ke",
    href: "/branches/dimples-pharmacy",
    themeColor: "green",
  },
  {
    id: 5,
    name: "Judes Collection",
    description: "Quality fashion and accessories.",
    phoneNumbers: ["+254 708 744280"],
    email: "info@judescollection.co.ke",
    website: "https://www.judescollection.co.ke",
    href: "/branches/judes-collection",
    themeColor: "pink",
  },
  {
    id: 6,
    name: "Rizara Meats",
    description: "Premium fresh meat and meat products.",
    phoneNumbers: ["+254 700 912362"],
    email: "info@rizarameats.com",
    website: "https://www.rizarameats.com",
    href: "/branches/rizara-meats",
    themeColor: "red",
  },
  {
    id: 7,
    name: "Dimples Prestige Motors Ltd",
    description:
      "Sales of both new and used motor vehicles — imported, assembled in Kenya, or locally used.",
    phoneNumbers: ["+254 700 912362"],
    email: "info@dimplesprestigemotors.co.ke",
    website: "https://www.dimplesprestigemotors.co.ke",
    href: "/branches/dimples-prestige-motors",
    themeColor: "blue",
  },
];
