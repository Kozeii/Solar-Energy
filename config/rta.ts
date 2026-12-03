import type { SiteConfig } from "@/types/site";

export const rtaSolarConfig = {
  identity: {
    name: "RTA Aircon & Solar Energy Services",
    tagline: "Air-conditioning and solar energy services in Santa Maria, Bulacan.",
    logo: {
      src: "/images/rta-logo.png",
      alt: "RTA Aircon & Solar Energy Services logo",
    },
    navbar: {
      wordmark: "RTA",
      subtitle: "AIRCON & SOLAR ENERGY SERVICES",
      layout: "compact",
    },
  },
  theme: {
    colorScheme: "light",
    colors: {
      primary: "#071B3A",
      secondary: "#087BDB",
      accent: "#F5B820",
      background: "#FFFFFF",
      surface: "#F4F8FC",
      foreground: "#071B3A",
      white: "#FFFFFF",
    },
  },
  navigation: {
    primary: [
      { label: "Home", href: "#home" },
      { label: "Solar Packages", href: "#solar-packages" },
      { label: "Aircon & Cooling", href: "#services" },
      { label: "Why Choose RTA", href: "#about" },
      { label: "Installation Process", href: "#how-it-works" },
      { label: "Gallery", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
    headerCta: {
      label: "Call RTA",
      href: "tel:09989097258",
    },
  },
  hero: {
    heading: {
      primary: "Air-conditioning and solar energy,",
      accent: "for Santa Maria and nearby areas.",
    },
    description:
      "RTA Aircon & Solar Energy Services provides air-conditioning and solar energy services in Santa Maria, Bulacan, with coverage in Santa Maria and nearby areas.",
    location: "Santa Maria, Bulacan",
    primaryCta: {
      label: "Explore Solar Packages",
      href: "#solar-packages",
    },
    secondaryCta: {
      label: "Contact RTA",
      href: "#contact",
    },
  },
  solarPackages: {
    eyebrow: "RTA Solar | 2026 package information",
    heading: "Solar packages and listed system details.",
    introduction:
      "Package sizes, panel counts, and PV capacities below are transcribed from the information supplied for RTA Solar's 2026 price list. No prices are included.",
    packageLabels: {
      systemSize: "Hybrid Solar System",
      panelCount: "Solar Panels",
      pvCapacity: "PV Capacity",
    },
    items: [
      { systemSize: "5 kW", panelCount: 8, pvCapacity: "4.96 kW PV" },
      { systemSize: "6 kW", panelCount: 10, pvCapacity: "6.20 kW PV" },
      { systemSize: "8 kW", panelCount: 13, pvCapacity: "8.06 kW PV" },
      { systemSize: "10 kW", panelCount: 16, pvCapacity: "9.92 kW PV" },
      { systemSize: "12 kW", panelCount: 20, pvCapacity: "12.4 kW PV" },
      { systemSize: "16 kW", panelCount: 26, pvCapacity: "16.12 kW PV" },
    ],
    inclusionHeading: "Advertised inclusions (confirm by package)",
    inclusions: [
      "Hybrid inverters",
      "LiFePO4 batteries",
      "Mounting structures",
      "AC/DC protection",
      "WiFi monitoring",
      "Professional installation",
    ],
    technicalNotice:
      "The supplied brief notes that some source specifications may be inconsistent. These figures are preserved as provided and have not been independently checked against the original poster. Confirm all technical details with RTA before publication or purchase.",
    cta: {
      label: "Ask About a Solar Package",
      href: "#contact",
    },
  },
  services: {
    heading: "Aircon & Cooling Services",
    introduction:
      "RTA is categorized as an air-conditioning and solar energy services business. Specific air-conditioning service types were not provided; contact RTA to confirm current offerings.",
    items: [],
    emptyMessage:
      "Air-conditioning service details and availability should be confirmed directly with RTA.",
    cta: {
      label: "Ask About Aircon Services",
      href: "#contact",
    },
  },
  about: {
    eyebrow: "Why Choose RTA",
    heading: "Local service information and clear package details.",
    description:
      "RTA Aircon & Solar Energy Services is based in Santa Maria, Bulacan, with service coverage in Santa Maria and nearby areas. The supplied information lists solar package options from 5 kW to 16 kW. Confirm current service scope and package specifications directly with RTA.",
    focusHeading: "Information provided",
    focusAreas: [
      "Based in Santa Maria, Bulacan",
      "Service coverage: Santa Maria and nearby areas",
      "Solar package options from 5 kW to 16 kW",
      "Air-conditioning and solar energy services",
    ],
    cta: {
      label: "View Solar Packages",
      href: "#solar-packages",
    },
  },
  customerJourney: {
    label: "Proposed process (confirm with RTA)",
    heading: "What happens after an inquiry?",
    introduction:
      "RTA's specific installation steps were not supplied. This illustrative planning sequence is not a confirmed company process and should be approved by RTA before publication.",
    stepLabel: "Proposed step",
    steps: [
      {
        number: "01",
        title: "Share Your Inquiry",
        description:
          "Tell RTA whether you are asking about a solar package or air-conditioning service.",
        icon: "MessageCircle",
      },
      {
        number: "02",
        title: "Confirm the Service Scope",
        description:
          "Confirm service type, location, and current availability directly with RTA.",
        icon: "MapPinned",
      },
      {
        number: "03",
        title: "Verify Package Specifications",
        description:
          "Review the selected system size, panel count, PV capacity, and inclusions with RTA.",
        icon: "PanelsTopLeft",
      },
      {
        number: "04",
        title: "Agree on Next Steps",
        description:
          "Confirm any assessment, quotation, scheduling, and installation arrangements with RTA.",
        icon: "Wrench",
      },
    ],
    cta: {
      label: "Contact RTA",
      href: "#contact",
    },
  },
  projects: {
    presentation: "illustrative",
    eyebrow: "Projects & Gallery",
    heading: "RTA project gallery",
    introduction:
      "No RTA project photos or verified project descriptions were supplied. These clearly marked sample cards are placeholders for approved material.",
    disclaimer:
      "Sample placeholders only. They do not represent completed RTA projects or installations.",
    items: [
      {
        title: "Solar project photo placeholder",
        description:
          "Replace with an RTA-approved solar project photo and verified details when available.",
        category: "Sample placeholder",
      },
      {
        title: "Aircon service photo placeholder",
        description:
          "Replace with an RTA-approved air-conditioning service photo and verified details when available.",
        category: "Sample placeholder",
      },
      {
        title: "Installation gallery placeholder",
        description:
          "Add only after RTA confirms the work and approves the image and description.",
        category: "Sample placeholder",
      },
    ],
  },
  contact: {
    eyebrow: "Contact RTA",
    heading: "Ask about packages and service availability.",
    description:
      "Call RTA or send an inquiry about solar package specifications or air-conditioning service availability.",
    location: {
      label: "Location",
      value: "Santa Maria, Bulacan",
    },
    phone: {
      label: "Phone",
      value: "09989097258",
      href: "tel:09989097258",
    },
  },
  inquiryForm: {
    heading: "Project inquiry",
    requiredFieldsIntroduction: "Fields marked * are required.",
    fields: {
      fullName: { label: "Full Name", required: true },
      contactNumber: { label: "Contact Number", required: true },
      location: { label: "Project Location", required: true },
      propertyType: { label: "Property Type", optionalLabel: "(optional)" },
      service: {
        label: "Solar Package or Service",
        optionalLabel: "(optional)",
      },
      message: { label: "Message", optionalLabel: "(optional)" },
    },
    propertyTypes: {
      placeholder: "Select a property type",
      options: ["Residential", "Commercial", "Other"],
    },
    servicePlaceholder:
      "Choose a solar package or leave blank for aircon inquiries",
    previewDisclosure:
      "This preview form does not submit or send leads. Call RTA at 09989097258 for current availability.",
    validationMessage:
      "This form is a preview only; your inquiry was not sent. Call RTA at 09989097258.",
    submitLabel: "Preview Inquiry",
  },
  footer: {
    navigationHeading: "Explore",
    contactHeading: "Contact",
    copyrightText: "Air-conditioning and solar energy services.",
  },
  seo: {
    title: "RTA Aircon & Solar Energy Services | Santa Maria, Bulacan",
    description:
      "Solar package information and air-conditioning service inquiries for RTA Aircon & Solar Energy Services in Santa Maria, Bulacan.",
    language: "en",
  },
} satisfies SiteConfig;
