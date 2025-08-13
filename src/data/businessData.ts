
export interface BusinessInfo {
  name: string;
  tagline: string;
  description: string;
  services: string[];
  contact: {
    phone: string;
    email: string;
    address: string;
    website?: string;
  };
  socials?: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export const businesses: Record<string, BusinessInfo> = {
  "dmpolin-connect": {
    name: "Dmpolin Connect",
    tagline: "Reliable Internet for Everyone",
    description:
      "Dmpolin Connect is a Nairobi-based ISP providing high-speed, affordable internet services for both homes and businesses.",
    services: [
      "Home Internet Packages",
      "Business Internet Solutions",
      "MikroTik Router Integration",
      "Hotspot Services",
    ],
    contact: {
      phone: "+254700000000",
      email: "support@dmpolinconnect.co.ke",
      address: "Nairobi, Kenya",
      website: "https://dmpolinconnect.co.ke",
    },
    socials: {
      facebook: "https://facebook.com/dmpolinconnect",
    },
  },

  "judes-collections": {
    name: "Judes Collections",
    tagline: "Trendy & Elegant Fashion",
    description:
      "Judes Collections offers stylish, high-quality clothing for men, women, and children at affordable prices.",
    services: ["Men's Wear", "Women's Wear", "Kids' Clothing", "Accessories"],
    contact: {
      phone: "+254701234567",
      email: "info@judescollections.com",
      address: "Nairobi, Kenya",
    },
  },

  "hapa-kule-tours": {
    name: "Hapa Kule Tours",
    tagline: "Your Adventure, Our Passion",
    description:
      "Hapa Kule Tours offers personalized travel experiences across Kenya and East Africa, from safaris to cultural tours.",
    services: [
      "Kenya Safaris",
      "Cultural Tours",
      "Beach Holidays",
      "Group Travel Packages",
    ],
    contact: {
      phone: "+254702345678",
      email: "bookings@hapakuletours.com",
      address: "Nairobi, Kenya",
    },
  },

  "cyprus-safaris": {
    name: "Cyprus Safaris",
    tagline: "Discover the Wild",
    description:
      "Cyprus Safaris specializes in tailor-made safari packages for nature lovers and adventure seekers.",
    services: ["Luxury Safaris", "Budget Safaris", "Wildlife Photography Tours"],
    contact: {
      phone: "+254703456789",
      email: "info@cyprussafaris.com",
      address: "Nairobi, Kenya",
    },
  },

  "rizara-meats": {
    name: "Rizara Meats",
    tagline: "Premium Halal Meat Exporters",
    description:
      "Rizara Meats exports premium quality halal meat to the GCC region, with full livestock lifecycle tracking.",
    services: [
      "Halal Meat Processing",
      "Export to GCC",
      "Livestock Management",
      "Farmer Partnerships",
    ],
    contact: {
      phone: "+254704567890",
      email: "sales@rizarameats.com",
      address: "Nairobi, Kenya",
    },
  },

  "dimples-pharmacy": {
    name: "Dimples Pharmacy",
    tagline: "Your Health, Our Priority",
    description:
      "Dimples Pharmacy offers a wide range of pharmaceutical products, health consultations, and prescription services.",
    services: ["Prescription Drugs", "Over-the-Counter Medicines", "Health Advice"],
    contact: {
      phone: "+254705678901",
      email: "support@dimplespharmacy.com",
      address: "Nairobi, Kenya",
    },
  },

  "dimples-prestige-motors": {
    name: "Dimples Prestige Motors",
    tagline: "Luxury on Wheels",
    description:
      "Dimples Prestige Motors deals in premium vehicles, offering both sales and leasing services.",
    services: ["Luxury Car Sales", "Car Leasing", "Vehicle Importation"],
    contact: {
      phone: "+254706789012",
      email: "sales@dimplesprestigemotors.com",
      address: "Nairobi, Kenya",
    },
  },
};
