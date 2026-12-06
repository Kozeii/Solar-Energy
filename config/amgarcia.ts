import type { SiteConfig } from "@/types/site";

export const amgarciaConfig = {
  identity: {
    name: "AMGarcia Architectural Design Studio",
    tagline: "Designing Spaces. Building Dreams.",
    navbar: {
      wordmark: "AMGarcia",
      subtitle: "Architectural Design Studio",
    },
  },
  theme: {
    colorScheme: "light",
    colors: {
      primary: "#102039",
      secondary: "#8C7445",
      accent: "#B89455",
      background: "#F7F5F0",
      surface: "#FFFEFC",
      foreground: "#172234",
      white: "#FFFEFC",
    },
    designTokens: {
      layout: {
        pageGutter: "clamp(1.25rem, 5vw, 3rem)",
        contentWidth: "80rem",
        readingWidth: "48rem",
        sectionSpacing: "clamp(5rem, 9vw, 8rem)",
        heroContentWidth: "84rem",
      },
      typography: {
        sizes: {
          display: "clamp(3.25rem, 8vw, 6.5rem)",
          heading: "clamp(2.25rem, 5vw, 4rem)",
          title: "clamp(1.25rem, 2vw, 1.625rem)",
          body: "1.0625rem",
          small: "0.875rem",
        },
        lineHeights: {
          display: 1.02,
          heading: 1.12,
          title: 1.3,
          body: 1.7,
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
        button: "0.125rem",
      },
    },
  },
  navigation: {
    primary: [
      { label: "Home", href: "#home" },
      { label: "Studio", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Portfolio", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
    headerCta: {
      label: "Discuss a Project",
      href: "#contact",
    },
  },
  hero: {
    heading: {
      primary: "Designing Spaces.",
      accent: "Building Dreams.",
    },
    description:
      "Architecture & Engineering services, a studio portfolio, and an inquiry preview.",
    location: "Magalang, Pampanga",
    primaryCta: {
      label: "Explore the Portfolio",
      href: "#projects",
    },
    secondaryCta: {
      label: "Contact the Studio",
      href: "#contact",
    },
    backgroundImage: {
      src: "/clients/amgarcia/images/hero.jpg",
      alt: "Modern residence with a geometric architectural facade",
    },
  },
  about: {
    eyebrow: "AMGarcia Architectural Design Studio",
    heading: "Architecture & Engineering",
    description:
      "Designing Spaces. Building Dreams. Explore the studio's listed services and featured project.",
    focusHeading: "Studio services",
    focusAreas: [
      "Architectural & Engineering",
      "Interior Design",
      "Technical Drafting (2D/3D)",
      "Project Supervision / Management",
    ],
    image: {
      src: "/clients/amgarcia/images/about.jpg",
      alt: "Modern tropical residence with stone columns and warm architectural lighting",
    },
    imagePresentation: "background",
    cta: {
      label: "View Services",
      href: "#services",
    },
  },
  services: {
    heading: "Services",
    introduction: "The studio's listed services include the following.",
    items: [
      { title: "Architectural & Engineering", icon: "PanelsTopLeft" },
      { title: "Interior Design", icon: "Blocks" },
      { title: "Technical Drafting (2D/3D)", icon: "Map" },
      { title: "Digital Blueprint", icon: "PanelsTopLeft" },
      { title: "Project Supervision / Management", icon: "HardHat" },
      { title: "Lot Survey", icon: "Map" },
      {
        title: "Building & Occupancy Permit Assistance",
        icon: "Wrench",
      },
      { title: "CCTV", icon: "Activity" },
      { title: "Photocopy / Printing", icon: "PanelsTopLeft" },
      { title: "Consultation", icon: "ChartNoAxesColumnIncreasing" },
    ],
    cta: {
      label: "Make an Inquiry",
      href: "#contact",
    },
  },
  projects: {
    presentation: "verified",
    eyebrow: "Featured Project",
    heading: "Project Portfolio",
    introduction: "Project details are shown as supplied.",
    items: [
      {
        title: "Two Storey Residence with Loft",
        description:
          "Status: Soon To Rise. Location: Madapdap, Mabalacat, Pampanga.",
      },
    ],
  },
  customerJourney: {
    label: "Form status",
    heading: "Form Status",
    introduction:
      "Inquiry preview only.\n\nThis inquiry form is currently running in preview mode. You can complete the form and review your information, but no inquiry will be sent to AMGarcia.",
    stepLabel: "Status",
    steps: [
      {
        number: "01",
        title: "Preview Only",
        description:
          "Form validation works directly in your browser. No actual submission takes place.",
        icon: "MessageCircle",
      },
      {
        number: "02",
        title: "Not Stored",
        description:
          "Your entered information is temporarily held in the form while you use the page. It is not saved to a database or sent to a server.",
        icon: "PanelsTopLeft",
      },
      {
        number: "03",
        title: "Not Yet Available",
        description:
          "Actual inquiry submission and consultation scheduling are not yet connected.",
        icon: "Wrench",
      },
    ],
    cta: {
      label: "Contact the Studio",
      href: "#contact",
    },
  },
  contact: {
    eyebrow: "Contact",
    heading: "Discuss a project with the studio.",
    description:
      "Use the contact details below to reach AMGarcia Architectural Design Studio. The inquiry form is preview-only and does not send or store information.",
    location: {
      label: "Address",
      value:
        "Ph2 Blk 11 Lot 7 Monreal St., Highview Hacienda Subd., Sto. Rosario, Magalang, Pampanga.",
    },
    phone: {
      label: "Phone",
      value: "+63 927 863 5213",
      href: "tel:+639278635213",
    },
    email: {
      label: "Email",
      value: "architectamgarcia@gmail.com",
      href: "mailto:architectamgarcia@gmail.com",
    },
  },
  inquiryForm: {
    heading: "Project inquiry preview",
    requiredFieldsIntroduction: "Fields marked * are required.",
    layout: "multi-step",
    fields: {
      fullName: { label: "Full Name", required: true },
      contactNumber: { label: "Contact Number", required: true },
      location: { label: "Project Location", required: true },
      propertyType: { label: "Project Type", optionalLabel: "(optional)" },
      service: { label: "Service", optionalLabel: "(optional)" },
      message: { label: "Project Notes", optionalLabel: "(optional)" },
    },
    scheduleFields: {
      preferredDate: {
        label: "Preferred Date",
        optionalLabel: "(optional)",
      },
      preferredTime: {
        label: "Preferred Time",
        optionalLabel: "(optional)",
      },
      disclosure:
        "Preferred schedules only. This is not a confirmed appointment.",
    },
    propertyTypes: {
      placeholder: "Select a project type",
      options: [],
    },
    servicePlaceholder: "Select a service",
    previewDisclosure:
      "Preview only. This form does not send or store your information.",
    validationMessage:
      "Preview only: your information has not been sent or stored.",
    submitLabel: "Preview only — not sent",
  },
  footer: {
    navigationHeading: "Explore",
    contactHeading: "Contact",
    copyrightText: "Architecture & Engineering.",
  },
  seo: {
    title: "AMGarcia Architectural Design Studio | Architecture & Engineering",
    description:
      "AMGarcia Architectural Design Studio. Designing Spaces. Building Dreams.",
    language: "en",
  },
} satisfies SiteConfig;
