import type { SiteConfig } from "@/types/site";
import {
  triSilverProjectCategories,
  triSilverProjects,
} from "@/config/tri-silver-projects";

export const triSilverConfig = {
  identity: {
    name: "Tri-Silver Builders Inc.",
    tagline: "Design. Engineering. Construction.",
    logo: {
      src: "/clients/tri-silver/images/tri-silver-logo.png",
      alt: "Tri-Silver Builders logo mark",
      width: 512,
      height: 512,
    },
    navbar: {
      wordmark: "TRI-SILVER",
      subtitle: "BUILDERS INC.",
    },
  },
  theme: {
    colorScheme: "light",
    colors: {
      primary: "#292522",
      secondary: "#B96743",
      accent: "#D99A32",
      background: "#F4EEE5",
      surface: "#F4EEE5",
      foreground: "#453A32",
      white: "#F4EEE5",
    },
    designTokens: {
      layout: {
        pageGutter: "clamp(1.25rem, 5vw, 3rem)",
        contentWidth: "82rem",
        readingWidth: "48rem",
        sectionSpacing: "clamp(4.5rem, 8vw, 7rem)",
        heroContentWidth: "86rem",
      },
      typography: {
        sizes: {
          display: "clamp(3rem, 7vw, 6rem)",
          heading: "clamp(2rem, 4vw, 3.25rem)",
          title: "clamp(1.25rem, 2vw, 1.625rem)",
          body: "1.0625rem",
          small: "0.875rem",
        },
        lineHeights: {
          display: 1.02,
          heading: 1.12,
          title: 1.28,
          body: 1.65,
          small: 1.5,
        },
      },
      radii: {
        sm: "0.125rem",
        md: "0.25rem",
        lg: "0.375rem",
        xl: "0.5rem",
        "2xl": "0.625rem",
        "3xl": "0.75rem",
        button: "0.25rem",
      },
      effects: {
        softShadow: "0 24px 60px -42px rgba(41, 37, 34, 0.38)",
      },
    },
  },
  homepageSectionOrder: [
    "clientLogos",
    "about",
    "services",
    "projects",
    "customerJourney",
  ],
  clientLogos: [
    {
      name: "BDO Unibank",
      image: {
        src: "/clients/tri-silver/images/clients/bdo-unibank.jpg",
        alt: "BDO Unibank logo shown on Tri-Silver's public website",
        width: 482,
        height: 312,
      },
    },
    {
      name: "Pilipinas Shell",
      image: {
        src: "/clients/tri-silver/images/clients/pilipinas-shell.png",
        alt: "Pilipinas Shell logo shown on Tri-Silver's public website",
        width: 420,
        height: 420,
      },
    },
    {
      name: "Megaworld",
      image: {
        src: "/clients/tri-silver/images/clients/megaworld.jpg",
        alt: "Megaworld logo shown on Tri-Silver's public website",
        width: 1400,
        height: 944,
      },
    },
    {
      name: "ASTROTEL",
      image: {
        src: "/clients/tri-silver/images/clients/astrotel.jpg",
        alt: "ASTROTEL logo shown on Tri-Silver's public website",
        width: 361,
        height: 140,
      },
    },
    {
      name: "LandBank of the Philippines",
      image: {
        src: "/clients/tri-silver/images/clients/landbank-of-the-philippines.png",
        alt: "LandBank of the Philippines logo shown on Tri-Silver's public website",
        width: 2000,
        height: 950,
      },
    },
    {
      name: "Wrigley",
      image: {
        src: "/clients/tri-silver/images/clients/wrigley.jpg",
        alt: "Wrigley logo shown on Tri-Silver's public website",
        width: 748,
        height: 270,
      },
    },
  ],
  navigation: {
    primary: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Projects", href: "#projects" },
      { label: "Process", href: "#how-it-works" },
      { label: "Contact", href: "#contact" },
    ],
    headerCta: {
      label: "Discuss a Project",
      href: "#contact",
    },
  },
  hero: {
    heading: {
      primary: "Design. Engineering.",
      accent: "Construction.",
    },
    description:
      "Tri-Silver Builders Inc. offers design and build, engineering design, general construction, and the Duro-Last Commercial Roofing System. Based in Plaridel, Bulacan.",
    location: "Plaridel, Bulacan",
    locationHref:
      "https://www.google.com/maps/search/?api=1&query=Tri-Silver%20Builders%20Inc.%2C%20Plaridel%2C%20Bulacan%2C%20Philippines",
    primaryCta: {
      label: "Discuss a Project",
      href: "#contact",
    },
    secondaryCta: {
      label: "Explore Services",
      href: "#services",
    },
    backgroundImage: {
      src: "/clients/tri-silver/images/projects/bdo-projects-angeles-pampanga.jpg",
      alt: "BDO branch exterior identified as Angeles - MacArthur Highway in Tri-Silver's published BDO Projects portfolio",
      width: 2047,
      height: 1221,
    },
  },
  about: {
    eyebrow: "About Tri-Silver",
    heading: "Design, engineering, and construction.",
    description:
      "Tri-Silver Builders Inc. is based in Plaridel, Bulacan. Its publicly described service areas include design and build, engineering design, general construction, and the Duro-Last Commercial Roofing System.",
    focusHeading: "Publicly described service areas",
    focusAreas: [
      "Design and Build",
      "Engineering Design",
      "General Construction",
      "Duro-Last Commercial Roofing System",
    ],
    cta: {
      label: "View Services",
      href: "#services",
    },
  },
  services: {
    heading: "Services",
    introduction:
      "Explore the service areas publicly described by Tri-Silver Builders Inc. Confirm project-specific scope and availability directly with the company.",
    items: [
      {
        title: "Design and Build",
        description:
          "Design and build services, as publicly described by Tri-Silver Builders Inc.",
        icon: "PanelsTopLeft",
      },
      {
        title: "Engineering Design",
        description:
          "Engineering design services. Specific disciplines and scope are not detailed in this concept.",
        icon: "Blocks",
      },
      {
        title: "General Construction",
        description:
          "General construction services. Specific project scope is not detailed in this concept.",
        icon: "HardHat",
      },
      {
        title: "Duro-Last Commercial Roofing System",
        description:
          "A commercial roofing system publicly listed by Tri-Silver Builders Inc.",
        icon: "Wrench",
      },
    ],
    cta: {
      label: "Contact Tri-Silver",
      href: "#contact",
    },
  },
  projects: {
    presentation: "verified",
    eyebrow: "Featured Projects",
    heading: "Projects",
    listingPath: "/projects",
    categories: triSilverProjectCategories,
    introduction:
      "The gallery reflects entries and categories from Tri-Silver's public projects page. Some source entries have no published title or description; proposed designs are labeled and are not presented as completed work.",
    items: triSilverProjects,
  },
  customerJourney: {
    label: "Illustrative concept process",
    heading: "A starting point for project conversations.",
    introduction:
      "These generic planning topics are illustrative only; they do not describe a verified Tri-Silver process.",
    stepLabel: "Possible topic",
    steps: [
      {
        number: "01",
        title: "Share the Project Brief",
        description:
          "Outline the project type, location, and initial questions for discussion.",
        icon: "MessageCircle",
      },
      {
        number: "02",
        title: "Confirm Requirements",
        description:
          "Discuss the requirements and service scope with an authorized company representative.",
        icon: "MapPinned",
      },
      {
        number: "03",
        title: "Review Design and Scope",
        description:
          "Review project-specific design, engineering, and construction considerations.",
        icon: "PanelsTopLeft",
      },
      {
        number: "04",
        title: "Agree on Next Steps",
        description:
          "Confirm any proposal, schedule, and next steps directly with Tri-Silver.",
        icon: "Wrench",
      },
    ],
    cta: {
      label: "Start a Conversation",
      href: "#contact",
    },
  },
  contact: {
    eyebrow: "Contact",
    heading: "Discuss your project with Tri-Silver.",
    description:
      "Contact details are listed on Tri-Silver's official website. This concept's inquiry form is a browser-only preview and does not send or store information.",
    location: {
      label: "Location",
      value: "Plaridel, Bulacan",
      href: "https://www.google.com/maps/search/?api=1&query=Tri-Silver%20Builders%20Inc.%2C%20Plaridel%2C%20Bulacan%2C%20Philippines",
    },
    phone: {
      label: "Phone",
      value: "+63 44 760 2568",
      href: "tel:+63447602568",
    },
    email: {
      label: "Email",
      value: "info@tri-silverbuilders.com",
      href: "mailto:info@tri-silverbuilders.com",
    },
    socialLinks: [
      {
        label: "YouTube",
        href: "https://www.youtube.com/@3silver2011",
        icon: "youtube",
      },
      {
        label: "Facebook",
        href: "https://www.facebook.com/trisilverbuildersinc",
        icon: "facebook",
      },
    ],
    businessHours: {
      timeZone: "Asia/Manila",
      mondayToFriday: { open: "08:00", close: "17:00" },
      saturday: {
        open: "08:00",
        close: "17:00",
        confirmation: "pending",
      },
      sunday: { closed: true },
    },
  },
  inquiryForm: {
    heading: "Project inquiry preview",
    requiredFieldsIntroduction: "Fields marked * are required.",
    fields: {
      fullName: { label: "Full Name", required: true },
      contactNumber: { label: "Contact Number", required: true },
      location: { label: "Project Location", required: true },
      propertyType: { label: "Project Type", optionalLabel: "(optional)" },
      service: { label: "Service Area", optionalLabel: "(optional)" },
      message: { label: "Project Notes", optionalLabel: "(optional)" },
    },
    propertyTypes: {
      placeholder: "Select a project type",
      options: ["Residential", "Commercial", "Other"],
    },
    servicePlaceholder: "Select a service area",
    previewDisclosure:
      "Unofficial concept only. This preview form does not send or store your information and is not connected to Tri-Silver.",
    validationMessage:
      "Preview only: your information has not been sent or stored and Tri-Silver has not been contacted.",
    submitLabel: "Preview only — not sent",
  },
  footer: {
    navigationHeading: "Explore",
    contactHeading: "Contact",
    copyrightText:
      "Unofficial website concept for design discussion. Not an authorized company website.",
  },
  seo: {
    title: "Tri-Silver Builders Inc. | Design. Engineering. Construction.",
    description:
      "An unofficial Tri-Silver Builders Inc. website concept featuring publicly described services and a preview-only inquiry form.",
    language: "en",
  },
} satisfies SiteConfig;
