export interface NavItem {
  label: string;
  href: string;
}

export interface AchievementItem {
  id: string;
  label: string;
  value: string;
  backDetail: string;
}

export interface ProductSizeOption {
  label: string;
  price: number | null;
}

export interface ProductItem {
  id: string;
  name: string;
  shortNote: string;
  image: string;
  expectedSize: string;
  sizes: ProductSizeOption[];
  defaultPrice: number | null;
}

export interface ServiceCardItem {
  id: string;
  title: string;
  description: string;
  image: string;
  expectedSize: string;
}

export interface ClientLogoSlot {
  id: string;
  label: string;
  slotNote: string;
}

export interface TeamMemberItem {
  id: string;
  name: string;
  role: string;
  image: string;
  expectedSize: string;
}

export interface ReviewItem {
  id: string;
  tag: string;
  quote: string;
  author: string;
  organisation: string;
  backDetail: string;
}

const business = {
  companyName: "[COMPANY NAME]",
  shortTagline: "Fire Safety Contractor",
  city: "[CITY]",
  phone: "[PHONE]",
  whatsappNumber: "[WHATSAPP NUMBER]",
  address: "[ADDRESS]",
  hours: "[HOURS]",
  gstin: "[GSTIN]",
  msmeNumber: "[MSME NUMBER]",
} as const;

export const siteData = {
  business,
  meta: {
    title: `${business.companyName} | Fire Safety Contractor in ${business.city} (Preview)`,
    description: `Fire safety supply, installation and maintenance in ${business.city} for factories, housing societies, schools, hospitals and offices.`,
    previewBanner:
      "Owner preview only — fill in placeholders in src/data/site.ts and replace images in public/images/ before publishing.",
  },
  nav: {
    items: [
      { label: "Products", href: "#products" },
      { label: "Services", href: "#services" },
      { label: "Clients", href: "#clients" },
      { label: "Team", href: "#team" },
      { label: "Reviews", href: "#reviews" },
      { label: "Site Survey", href: "#site-survey" },
    ] satisfies NavItem[],
    callCta: `Call ${business.phone}`,
    surveyCta: "Book Survey",
    menuOpenLabel: "Open menu",
    menuCloseLabel: "Close menu",
  },
  hero: {
    eyebrow: `GST Invoice • MSME Registered • ${business.city}`,
    initialHeadline: {
      line1: "PROTECT",
      line2: "WHAT MATTERS",
    },
    sprayedHeadline: {
      line1: "BE READY",
      line2: "BEFORE FIRE",
    },
    subheadline: `Fire safety supply, installation and maintenance in ${business.city}. Built for factories, housing societies, schools, hospitals and offices.`,
    primaryCta: "Book a Site Survey",
    secondaryCta: "WhatsApp",
    defaultWhatsAppMessage: `Hello ${business.companyName}, I would like to ask about fire safety work in ${business.city}.`,
    tapToSprayLabel: "Tap to spray",
    tapToResetLabel: "Click again to reset",
    stillImage: {
      src: "/images/hero/extinguisher-still.jpg",
      alt: "Fire extinguisher preview image",
      expectedSize: "600 × 750 px (4:5)",
    },
  },
  achievements: {
    ariaLabel: "Key figures",
    flipHint: "Hover or tap card",
    items: [
      {
        id: "projects",
        label: "Projects",
        value: "--",
        backDetail: "Completed installations & supply orders (add verified count).",
      },
      {
        id: "years",
        label: "Years",
        value: "--",
        backDetail: "Years of active fire safety contracting (add verified years).",
      },
      {
        id: "amc-clients",
        label: "AMC Clients",
        value: "--",
        backDetail: "Sites under yearly maintenance contract (add verified count).",
      },
      {
        id: "tenders",
        label: "Tenders",
        value: "--",
        backDetail: "Institutional & society tenders handled (add verified count).",
      },
    ] satisfies AchievementItem[],
  },
  products: {
    heading: "Products and Prices",
    subheading:
      "Select a size where applicable, adjust quantity, and ask directly on WhatsApp.",
    priceSuffix: "+ 18% GST",
    askForPriceLabel: "Ask for price + 18% GST",
    quantityLabel: "Quantity",
    quoteButtonLabel: "Get Quote on WhatsApp",
    items: [
      {
        id: "abc",
        name: "ABC",
        shortNote: "Dry powder extinguisher for Class A, B & C fires.",
        image: "/images/products/abc.jpg",
        expectedSize: "600 × 750 px (4:5)",
        sizes: [
          { label: "1 kg", price: null },
          { label: "2 kg", price: null },
          { label: "4 kg", price: null },
          { label: "6 kg", price: null },
          { label: "9 kg", price: null },
        ],
        defaultPrice: null,
      },
      {
        id: "co2",
        name: "CO2",
        shortNote: "Carbon dioxide unit suited for electrical panels & rooms.",
        image: "/images/products/co2.jpg",
        expectedSize: "600 × 750 px (4:5)",
        sizes: [
          { label: "2 kg", price: null },
          { label: "4.5 kg", price: null },
        ],
        defaultPrice: null,
      },
      {
        id: "clean-agent",
        name: "Clean Agent",
        shortNote: "Residue-free extinguisher for server rooms & sensitive gear.",
        image: "/images/products/clean-agent.jpg",
        expectedSize: "600 × 750 px (4:5)",
        sizes: [
          { label: "1 kg", price: null },
          { label: "2 kg", price: null },
          { label: "4 kg", price: null },
          { label: "6 kg", price: null },
        ],
        defaultPrice: null,
      },
      {
        id: "water-foam",
        name: "Water/Foam",
        shortNote: "For solid material and flammable liquid fire zones.",
        image: "/images/products/water-foam.jpg",
        expectedSize: "600 × 750 px (4:5)",
        sizes: [{ label: "9 L", price: null }],
        defaultPrice: null,
      },
      {
        id: "kitchen-wet-chemical",
        name: "Kitchen Wet Chemical",
        shortNote: "Designed for commercial kitchen oil & grease fires.",
        image: "/images/products/kitchen-wet-chemical.jpg",
        expectedSize: "600 × 750 px (4:5)",
        sizes: [{ label: "6 L", price: null }],
        defaultPrice: null,
      },
      {
        id: "hydrant-valve",
        name: "Hydrant Valve",
        shortNote: "Landing valve assembly for building hydrant risers.",
        image: "/images/products/hydrant-valve.jpg",
        expectedSize: "600 × 750 px (4:5)",
        sizes: [],
        defaultPrice: null,
      },
      {
        id: "hose-reel",
        name: "Hose Reel",
        shortNote: "Wall-mounted drum and rubber hose for quick reach.",
        image: "/images/products/hose-reel.jpg",
        expectedSize: "600 × 750 px (4:5)",
        sizes: [],
        defaultPrice: null,
      },
      {
        id: "sprinkler",
        name: "Sprinkler",
        shortNote: "Automatic ceiling sprinkler heads for wet pipe lines.",
        image: "/images/products/sprinkler.jpg",
        expectedSize: "600 × 750 px (4:5)",
        sizes: [],
        defaultPrice: null,
      },
      {
        id: "smoke-detector",
        name: "Smoke Detector",
        shortNote: "Ceiling-mounted smoke sensing unit for early warning.",
        image: "/images/products/smoke-detector.jpg",
        expectedSize: "600 × 750 px (4:5)",
        sizes: [],
        defaultPrice: null,
      },
    ] satisfies ProductItem[],
  },
  services: {
    heading: "Services",
    subheading: "Supply, installation, testing and compliance help under one roof.",
    items: [
      {
        id: "refilling",
        title: "Refilling",
        description:
          "Scheduled pressure testing, powder/gas refilling and service tagging for extinguishers.",
        image: "/images/services/refilling.jpg",
        expectedSize: "800 × 500 px (16:10)",
      },
      {
        id: "sprinkler-system",
        title: "Sprinkler System",
        description:
          "Layout, piping, sprinkler heads and pressure checks for basements, warehouses and floors.",
        image: "/images/services/sprinkler-system.jpg",
        expectedSize: "800 × 500 px (16:10)",
      },
      {
        id: "hydrant-system",
        title: "Hydrant System",
        description:
          "Riser lines, landing valves, hose boxes, yard hydrants and pump room maintenance.",
        image: "/images/services/hydrant-system.jpg",
        expectedSize: "800 × 500 px (16:10)",
      },
      {
        id: "fire-alarm",
        title: "Fire Alarm",
        description:
          "Smoke detectors, manual call points, hooters and control panel wiring & testing.",
        image: "/images/services/fire-alarm.jpg",
        expectedSize: "800 × 500 px (16:10)",
      },
      {
        id: "amc",
        title: "AMC",
        description:
          "Planned yearly maintenance visits, fault checks and clear inspection registers.",
        image: "/images/services/amc.jpg",
        expectedSize: "800 × 500 px (16:10)",
      },
      {
        id: "fire-noc-help",
        title: "Fire NOC Help",
        description:
          "Site gap checks, equipment readiness and documentation support for NOC applications.",
        image: "/images/services/fire-noc-help.jpg",
        expectedSize: "800 × 500 px (16:10)",
      },
    ] satisfies ServiceCardItem[],
  },
  clients: {
    heading: "Organisations we have served",
    subheading:
      "Add approved client logos here once permission is confirmed.",
    items: [
      { id: "client-1", label: "Client logo", slotNote: "Factory / Plant" },
      { id: "client-2", label: "Client logo", slotNote: "Housing Society" },
      { id: "client-3", label: "Client logo", slotNote: "School / College" },
      { id: "client-4", label: "Client logo", slotNote: "Hospital / Clinic" },
      { id: "client-5", label: "Client logo", slotNote: "Office Building" },
      { id: "client-6", label: "Client logo", slotNote: "Warehouse" },
    ] satisfies ClientLogoSlot[],
  },
  team: {
    heading: "Our Team",
    subheading: "Replace photos and roles in src/data/site.ts with real team details.",
    items: [
      {
        id: "team-1",
        name: "[TEAM MEMBER 1]",
        role: "[ROLE — e.g. Proprietor / Lead]",
        image: "/images/team/team-1.jpg",
        expectedSize: "480 × 600 px (4:5)",
      },
      {
        id: "team-2",
        name: "[TEAM MEMBER 2]",
        role: "[ROLE — e.g. Site Supervisor]",
        image: "/images/team/team-2.jpg",
        expectedSize: "480 × 600 px (4:5)",
      },
      {
        id: "team-3",
        name: "[TEAM MEMBER 3]",
        role: "[ROLE — e.g. AMC Technician]",
        image: "/images/team/team-3.jpg",
        expectedSize: "480 × 600 px (4:5)",
      },
      {
        id: "team-4",
        name: "[TEAM MEMBER 4]",
        role: "[ROLE — e.g. Office & Billing]",
        image: "/images/team/team-4.jpg",
        expectedSize: "480 × 600 px (4:5)",
      },
    ] satisfies TeamMemberItem[],
  },
  reviews: {
    heading: "Client Reviews",
    subheading:
      "Sample review layout only — replace with real verified quotes after client permission.",
    hoverHint: "Hover or tap card to flip",
    items: [
      {
        id: "review-1",
        tag: "SAMPLE",
        quote:
          "\"Sample placeholder: Extinguisher refilling and hydrant inspection completed cleanly with GST invoice.\"",
        author: "[CLIENT NAME 1]",
        organisation: `[FACTORY / SOCIETY NAME], ${business.city}`,
        backDetail:
          "SAMPLE ONLY — Replace with real client quote, work done, and date after written permission.",
      },
      {
        id: "review-2",
        tag: "SAMPLE",
        quote:
          "\"Sample placeholder: Clear site survey notes and timely yearly AMC visit for our society blocks.\"",
        author: "[CLIENT NAME 2]",
        organisation: `[HOUSING SOCIETY NAME], ${business.city}`,
        backDetail:
          "SAMPLE ONLY — Replace with real client quote, work done, and date after written permission.",
      },
      {
        id: "review-3",
        tag: "SAMPLE",
        quote:
          "\"Sample placeholder: Helped us check equipment gaps before our school Fire NOC renewal.\"",
        author: "[CLIENT NAME 3]",
        organisation: `[SCHOOL / OFFICE NAME], ${business.city}`,
        backDetail:
          "SAMPLE ONLY — Replace with real client quote, work done, and date after written permission.",
      },
      {
        id: "review-4",
        tag: "SAMPLE",
        quote:
          "\"Sample placeholder: Straightforward quote and neat installation across all office floors.\"",
        author: "[CLIENT NAME 4]",
        organisation: `[OFFICE / HOSPITAL NAME], ${business.city}`,
        backDetail:
          "SAMPLE ONLY — Replace with real client quote, work done, and date after written permission.",
      },
    ] satisfies ReviewItem[],
  },
  form: {
    heading: "Book a Site Survey",
    subheading:
      "Fill in your details below. Submitting opens WhatsApp with your request prefilled.",
    fields: {
      name: {
        label: "Your Name",
        placeholder: "Enter your full name",
        requiredError: "Please enter your name.",
      },
      phone: {
        label: "Phone Number",
        placeholder: "10-digit mobile number",
        requiredError: "Please enter your phone number.",
        invalidError:
          "Please enter a valid phone number (at least 10 digits).",
      },
      service: {
        label: "Service Needed",
        placeholder: "Select a service",
        requiredError: "Please select a service.",
        options: [
          "Extinguisher supply and refilling",
          "Sprinkler and hydrant work",
          "Fire alarm setup",
          "Yearly maintenance (AMC)",
          "Fire NOC help",
          "Not sure — need site advice",
        ],
      },
      city: {
        label: "City or Area",
        placeholder: `e.g. ${business.city} / Industrial Area`,
        requiredError: "Please enter your city or area.",
      },
    },
    privacyNote:
      "Your phone number is used only to contact you about this site survey.",
    sendReminder:
      "Note: Clicking the button opens WhatsApp with your message ready. You must press Send inside WhatsApp to complete your request.",
    submitButton: "Continue to WhatsApp",
    successTitle: "WhatsApp message ready — please press Send in WhatsApp",
    successBody:
      "If WhatsApp opened in a new window, check it and tap Send. If it did not open automatically, use the button below.",
    openAgainButton: "Open WhatsApp with details",
    placeholderNumberNote: `Preview note: ${business.whatsappNumber} is still a placeholder in src/data/site.ts, so WhatsApp opens without a preset recipient.`,
  },
  footer: {
    aboutText: `Fire safety supply, installation and yearly maintenance for commercial, industrial and residential buildings in ${business.city}.`,
    detailsHeading: "Business Details",
    labels: {
      phone: "Phone",
      address: "Address",
      hours: "Hours",
      gstin: "GSTIN",
      msme: "MSME",
    },
    legalNote: `Preview site (noindex) • ${business.companyName}`,
  },
  mobileBar: {
    callLabel: "Call",
    whatsappLabel: "WhatsApp",
  },
} as const;

export function formatProductPrice(price: number | null): string {
  if (price === null) {
    return siteData.products.askForPriceLabel;
  }
  return `₹${price.toLocaleString("en-IN")} ${siteData.products.priceSuffix}`;
}

export function buildPhoneHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, "");
  return cleaned ? `tel:${cleaned}` : "#site-survey";
}

export function buildWhatsAppUrl(
  rawNumber: string,
  message: string
): {
  url: string;
  hasRealNumber: boolean;
} {
  const digits = rawNumber.replace(/\D/g, "");
  const encodedMessage = encodeURIComponent(message);
  if (digits.length >= 10) {
    return {
      url: `https://wa.me/${digits}?text=${encodedMessage}`,
      hasRealNumber: true,
    };
  }
  return {
    url: `https://wa.me/?text=${encodedMessage}`,
    hasRealNumber: false,
  };
}
