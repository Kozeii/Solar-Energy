import type { SiteConfig } from "@/types/site";

export const securedtekSolarConfig = {
  identity: {
    name: "Securedtek Solar PH",
    tagline: "Secure Your Energy. Empower Your Future.",
    logo: {
      src: "/clients/securedtek-solar-ph/images/securedtek-logo.jpg",
      alt: "Securedtek Solar PH logo with solar panels, a lightning bolt, and the brand tagline",
      width: 2048,
      height: 2048,
    },
    navbar: {
      wordmark: "Securedtek Solar PH",
    },
  },
  theme: {
    colorScheme: "light",
    colors: {
      primary: "#10243A",
      secondary: "#2467A8",
      accent: "#E87524",
      background: "#F4F6F8",
      surface: "#FFFFFF",
      foreground: "#172638",
      white: "#FFFFFF",
    },
    designTokens: {
      layout: {
        pageGutter: "clamp(1.25rem, 4vw, 2.25rem)",
        contentWidth: "76rem",
        readingWidth: "48rem",
        sectionSpacing: "clamp(4.5rem, 8vw, 7.25rem)",
        heroContentWidth: "78rem",
      },
      typography: {
        sizes: {
          display: "clamp(3rem, 6vw, 5rem)",
          heading: "clamp(2rem, 4vw, 3.125rem)",
          title: "clamp(1.25rem, 2vw, 1.625rem)",
          body: "1.0625rem",
          small: "0.875rem",
        },
        lineHeights: {
          display: 1.04,
          heading: 1.12,
          title: 1.28,
          body: 1.65,
          small: 1.5,
        },
      },
      radii: {
        sm: "0.25rem",
        md: "0.375rem",
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem",
        "3xl": "1.25rem",
        button: "0.375rem",
      },
      effects: {
        softShadow: "0 24px 60px -45px rgba(16, 36, 58, 0.36)",
      },
    },
  },
  navigation: {
    primary: [
      { label: "Home", href: "#home" },
      { label: "Services", href: "#services" },
      { label: "About", href: "#about" },
      { label: "Journey", href: "#how-it-works" },
      { label: "Contact", href: "#contact" },
    ],
    headerCta: {
      label: "Concept details",
      href: "#contact",
    },
  },
  hero: {
    heading: {
      primary: "Solar for",
      accent: "homes and businesses.",
    },
    description:
      "Secure Your Energy. Empower Your Future. This is an unofficial website concept for prospect outreach, not an authorized Securedtek website. Public announcements describe residential and commercial solar installations, hybrid systems, and battery storage; details remain unverified.",
    location: "Marilao, Bulacan 3019",
    primaryCta: {
      label: "Explore solar services",
      href: "#services",
    },
    secondaryCta: {
      label: "About this concept",
      href: "#about",
    },
    image: {
      src: "/clients/securedtek-solar-ph/images/solar-system-concept.svg",
      alt: "Illustrative solar panel and battery system diagram, not a Securedtek installation",
      caption: "Illustrative concept only. Not a Securedtek installation.",
    },
  },
  about: {
    eyebrow: "About this concept",
    heading: "A prospective site, not an authorized company website.",
    description:
      "This unofficial concept uses the Securedtek Solar PH name and a publicly listed location in Marilao, Bulacan. Its content is based on limited public information and has not been approved or verified by an authorized company representative.",
    focusHeading: "Publicly described areas",
    focusAreas: [
      "Residential solar installations",
      "Commercial solar installations",
      "Hybrid solar systems",
      "Battery storage",
    ],
    cta: {
      label: "Review concept limitations",
      href: "#contact",
    },
  },
  services: {
    heading: "Publicly described solar services",
    introduction:
      "The categories below reflect public announcements only. Specific services, equipment, availability, service areas, and technical details require confirmation before publication.",
    items: [
      {
        title: "Residential Solar Installations",
        description:
          "Residential solar installations are publicly advertised. System design, scope, equipment, and availability have not been verified.",
        icon: "PanelsTopLeft",
      },
      {
        title: "Commercial Solar Installations",
        description:
          "Commercial solar installations are publicly advertised. Project capabilities, scope, and availability have not been verified.",
        icon: "HardHat",
      },
      {
        title: "Hybrid Solar Systems",
        description:
          "Hybrid solar systems are publicly advertised. Configurations and technical specifications have not been verified.",
        icon: "Blocks",
      },
      {
        title: "Battery Storage",
        description:
          "Battery storage is publicly advertised. Products, capacities, warranties, and package details have not been verified.",
        icon: "Activity",
      },
    ],
    cta: {
      label: "See concept details",
      href: "#contact",
    },
  },
  customerJourney: {
    label: "Illustrative concept",
    heading: "A possible path for a solar inquiry.",
    introduction:
      "These generic planning steps are illustrative only; they do not describe a confirmed Securedtek process.",
    stepLabel: "Possible step",
    steps: [
      {
        number: "01",
        title: "Describe the Project",
        description:
          "A prospect could outline the property, intended use, and questions for discussion.",
        icon: "MessageCircle",
      },
      {
        number: "02",
        title: "Review Site Considerations",
        description:
          "Site and energy requirements may be topics to discuss with an authorized provider.",
        icon: "MapPinned",
      },
      {
        number: "03",
        title: "Confirm System Options",
        description:
          "Any system design, equipment, and specifications would need to be confirmed directly.",
        icon: "PanelsTopLeft",
      },
      {
        number: "04",
        title: "Agree on Next Steps",
        description:
          "Availability, scope, pricing, warranties, and arrangements require direct confirmation.",
        icon: "Wrench",
      },
    ],
    cta: {
      label: "Review concept limitations",
      href: "#contact",
    },
  },
  contact: {
    eyebrow: "Concept information",
    heading: "This preview does not contact Securedtek.",
    description:
      "This is an unofficial website concept. The contact details below were provided for this concept and should be confirmed directly before publication. This preview form does not send or store information.",
    location: {
      label: "Location",
      value: "Marilao, Bulacan 3019",
    },
    phone: {
      label: "Phone",
      value: "0917 682 3210",
    },
    email: {
      label: "Email",
      value: "securedteksolarphilips@gmail.com",
      href: "mailto:securedteksolarphilips@gmail.com",
    },
    socialLinks: [
      {
        label: "Instagram @securedteksolarph",
        href: "https://www.instagram.com/securedteksolarph/",
      },
    ],
  },
  inquiryForm: {
    heading: "Preview-only inquiry form",
    requiredFieldsIntroduction: "Fields marked * are required.",
    fields: {
      fullName: { label: "Full Name", required: true },
      contactNumber: { label: "Contact Number", required: true },
      location: { label: "Project Location", required: true },
      propertyType: { label: "Property Type", optionalLabel: "(optional)" },
      service: { label: "Area of Interest", optionalLabel: "(optional)" },
      message: { label: "Project Notes", optionalLabel: "(optional)" },
    },
    propertyTypes: {
      placeholder: "Select a property type",
      options: ["Residential", "Commercial", "Other"],
    },
    servicePlaceholder: "Select a publicly described area",
    previewDisclosure:
      "Unofficial concept only. This preview form does not send or store your information and is not connected to Securedtek.",
    validationMessage:
      "Preview only: your information has not been sent or stored and Securedtek has not been contacted.",
    submitLabel: "Preview only — not sent",
  },
  footer: {
    navigationHeading: "Explore this concept",
    contactHeading: "Contact details",
    copyrightText:
      "Unofficial website concept for prospect outreach. Not an authorized Securedtek Solar PH website.",
  },
  seo: {
    title: "Securedtek Solar PH | Unofficial Website Concept",
    description:
      "An unofficial Securedtek Solar PH website concept for prospect outreach, based on limited public information and subject to verification.",
    language: "en",
  },
} satisfies SiteConfig;
