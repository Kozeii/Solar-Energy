import type { SiteConfig } from "@/types/site";

export const suncrestSolarSolutionsConfig = {
  identity: {
    name: "Suncrest Solar Solutions",
    tagline: "Smarter Solar for Everyday Living",
  },
  theme: {
    colorScheme: "light",
    colors: {
      primary: "#142B49",
      accent: "#E6A23C",
      background: "#F7F8F5",
      surface: "#FFFFFF",
      foreground: "#202923",
      white: "#FFFFFF",
    },
  },
  navigation: {
    primary: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Projects", href: "#projects" },
      { label: "Journey", href: "#how-it-works" },
      { label: "Contact", href: "#contact" },
    ],
    headerCta: {
      label: "Plan a Consultation",
      href: "#contact",
    },
  },
  hero: {
    heading: {
      primary: "Smarter solar starts with a plan.",
      accent: "Made for everyday living.",
    },
    description:
      "This fictional demo shows how a solar business might help households explore energy needs, site considerations, and possible next steps.",
    location: "Quezon City, Philippines",
    primaryCta: {
      label: "Start a Conversation",
      href: "#contact",
    },
    secondaryCta: {
      label: "Explore Services",
      href: "#services",
    },
  },
  about: {
    eyebrow: "About Suncrest Solar Solutions",
    heading: "Practical solar planning for everyday living.",
    description:
      "Suncrest Solar Solutions is a fictional test identity created to demonstrate this reusable landing page. It does not represent a real company or verified operating services.",
    focusHeading: "Example areas to explore",
    focusAreas: [
      "Everyday energy-use conversations",
      "Property and site considerations",
      "Clear system-planning discussions",
      "Installation coordination options",
    ],
    cta: {
      label: "View Example Services",
      href: "#services",
    },
  },
  services: {
    heading: "Support for each planning step.",
    introduction:
      "This fictional service list demonstrates how a solar business could describe its offering. Verify actual services before publishing a real business site.",
    items: [
      {
        title: "Solar Consultation and Energy Review",
        description:
          "A sample starting point for discussing household energy use and project priorities.",
        icon: "Activity",
      },
      {
        title: "Site and Roof Assessment",
        description:
          "Example copy for reviewing roof orientation, shading, and site conditions.",
        icon: "Map",
      },
      {
        title: "Solar System Planning",
        description:
          "Illustrative planning support to consider system components in relation to project needs.",
        icon: "PanelsTopLeft",
      },
      {
        title: "Installation Coordination",
        description:
          "Example coordination support for questions around installation planning.",
        icon: "HardHat",
      },
      {
        title: "System Integration and Performance Review",
        description:
          "Illustrative copy for discussing system integration and future performance checks.",
        icon: "Blocks",
      },
    ],
    cta: {
      label: "Discuss a Project Idea",
      href: "#contact",
    },
  },
  customerJourney: {
    label: "Fictional example journey",
    heading: "A considered path from questions to a plan.",
    introduction:
      "These illustrative steps demonstrate a possible customer journey; they do not describe an operating company's process.",
    stepLabel: "Step",
    steps: [
      {
        number: "01",
        title: "Share Your Priorities",
        description:
          "Start with an example conversation about the property, energy use, and project goals.",
        icon: "MessageCircle",
      },
      {
        number: "02",
        title: "Review the Site",
        description:
          "Consider how site conditions could shape the next planning questions.",
        icon: "MapPinned",
      },
      {
        number: "03",
        title: "Explore a System Plan",
        description:
          "Illustrate how design options might be discussed against the stated needs.",
        icon: "PanelsTopLeft",
      },
      {
        number: "04",
        title: "Consider Next Steps",
        description:
          "Outline possible coordination and support topics for a future project.",
        icon: "Wrench",
      },
    ],
    cta: {
      label: "Discuss a Project Idea",
      href: "#contact",
    },
  },
  contact: {
    eyebrow: "Contact",
    heading: "Start with a conversation.",
    description:
      "This fictional test page has no published contact channels. The inquiry form is a preview and does not send or store information.",
    location: {
      label: "Location",
      value: "Quezon City, Philippines",
    },
  },
  inquiryForm: {
    heading: "Solar project inquiry",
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
    servicePlaceholder: "Select an area of interest",
    previewDisclosure:
      "Fictional demo only: this preview form validates fields in your browser but does not send inquiries.",
    validationMessage:
      "This fictional preview is not connected to an inquiry service, so your information has not been sent.",
    submitLabel: "Preview Inquiry",
  },
  footer: {
    navigationHeading: "Navigation",
    contactHeading: "Example location",
    copyrightText:
      "Fictional demonstration only. Suncrest Solar Solutions is not a real company.",
  },
  seo: {
    title: "Suncrest Solar Solutions (Fictional Demo) | Solar Planning",
    description:
      "A fictional solar landing page configuration for template testing in Quezon City, Philippines. Suncrest Solar Solutions is not a real company.",
    language: "en",
  },
} satisfies SiteConfig;
