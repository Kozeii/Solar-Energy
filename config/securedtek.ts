import type { SiteConfig } from "@/types/site";

export const securedtekSolarConfig = {
  identity: {
    name: "Securedtek Solar PH",
    tagline: "Unofficial website concept for prospect outreach.",
  },
  theme: {
    colorScheme: "light",
    colors: {
      primary: "#102A46",
      secondary: "#1D4B75",
      accent: "#D8AC4B",
      background: "#F7F9FC",
      surface: "#FFFFFF",
      foreground: "#182637",
      white: "#FFFFFF",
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
      primary: "Solar for homes and businesses.",
      accent: "A concept built on public information.",
    },
    description:
      "An unofficial website concept for prospect outreach. Public announcements describe residential and commercial solar installations, hybrid systems, and battery storage; current offerings and details have not been independently verified.",
    location: "Marilao, Bulacan, Philippines (public listing; verify before publication)",
    primaryCta: {
      label: "Explore publicly described services",
      href: "#services",
    },
    secondaryCta: {
      label: "About this concept",
      href: "#about",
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
    heading: "Publicly described solar activities",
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
      "No official phone number, email address, or inquiry channel has been confirmed for this concept. The location below is based on a public listing and should be verified before publication. This preview form does not send or store information.",
    location: {
      label: "Publicly listed location",
      value: "Marilao, Bulacan, Philippines (verify before publication)",
    },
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
    contactHeading: "Public listing",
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
