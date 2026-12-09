import type { SiteConfig } from "@/types/site";

export const greenPastureConfig = {
  identity: {
    name: "Green Pasture Hydroponics Supply",
    tagline: "Hydroponics • Learning • Growth",
    logo: {
      src: "/clients/green-pasture/images/GP-logo.jpg",
      alt: "Green Pasture Hydroponics Supply logo",
    },
    navbar: {
      wordmark: "GREEN PASTURE",
      subtitle: "HYDROPONICS SUPPLY",
    },
  },
  theme: {
    colorScheme: "light",
    colors: {
      primary: "#155B37",
      secondary: "#23833B",
      accent: "#E99A22",
      background: "#F5F1E7",
      surface: "#F5F1E7",
      foreground: "#123B59",
      white: "#F5F1E7",
    },
    designTokens: {
      layout: {
        pageGutter: "clamp(1.25rem, 5vw, 3rem)",
        contentWidth: "82rem",
        readingWidth: "48rem",
        sectionSpacing: "clamp(4.5rem, 8vw, 7rem)",
        heroContentWidth: "82rem",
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
        sm: "0.25rem",
        md: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
        button: "0.5rem",
      },
      effects: {
        softShadow: "0 24px 60px -42px rgba(18, 59, 89, 0.28)",
      },
    },
  },
  homepageSectionOrder: ["about", "services", "customerJourney"],
  navigation: {
    primary: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Learning", href: "#services" },
      { label: "Journey", href: "#how-it-works" },
      { label: "Contact", href: "#contact" },
    ],
    headerCta: {
      label: "Get in Touch",
      href: "#contact",
    },
  },
  hero: {
    eyebrow: "HYDROPONICS • LEARNING • GROWTH",
    heading: {
      primary: "Grow More. Learn More.",
      accent: "Start Anywhere.",
    },
    description:
      "Discover practical hydroponics methods and learn through real growing experiences.",
    location: "Guiguinto, Bulacan, Philippines",
    locationHref:
      "https://www.google.com/maps/dir/?api=1&destination=Green%20Pasture%20Hydroponics%20Supply%2C%20Guiguinto%2C%20Bulacan%2C%20Philippines",
    primaryCta: {
      label: "Get in Touch",
      href: "#contact",
    },
    secondaryCta: {
      label: "Explore Learning",
      href: "#services",
    },
    backgroundImage: {
      src: "/clients/green-pasture/images/backgroundImage.jpg",
      alt: "Green Pasture Hydroponics greenhouse",
    },
  },
  about: {
    eyebrow: "About Green Pasture",
    heading: "Practical growing starts with learning.",
    description:
      "Green Pasture Hydroponics Supply is based in Guiguinto, Bulacan. This concept centers on practical hydroponics, hands-on learning, growing knowledge, and sustainable agriculture.",
    focusHeading: "A learning-focused direction",
    focusAreas: [
      "Practical hydroponics",
      "Hands-on learning",
      "Growing knowledge",
      "Sustainable agriculture",
    ],
    cta: {
      label: "Explore Learning",
      href: "#services",
    },
  },
  services: {
    heading: "Learn through practical growing.",
    introduction:
      "These are learning themes for this website concept, not a confirmed catalogue of services or products. Contact Green Pasture directly to confirm current offerings and availability.",
    items: [
      {
        title: "Hydroponics Fundamentals",
        description:
          "Explore practical hydroponics methods and the ideas behind soilless growing.",
        icon: "Activity",
      },
      {
        title: "Hands-on Learning",
        description:
          "Build understanding through real growing experiences and practical exploration.",
        icon: "Blocks",
      },
      {
        title: "Growing Knowledge",
        description:
          "Discover approachable ways to learn about growing with hydroponics.",
        icon: "ChartNoAxesColumnIncreasing",
      },
      {
        title: "Sustainable Agriculture",
        description:
          "Explore how hydroponics can be part of a broader interest in sustainable agriculture.",
        icon: "Map",
      },
    ],
    cta: {
      label: "Ask About Availability",
      href: "#contact",
    },
  },
  customerJourney: {
    label: "Illustrative learning journey",
    heading: "A place to begin, wherever you are.",
    introduction:
      "This general learning pathway is illustrative only; it does not represent a confirmed Green Pasture program or process.",
    stepLabel: "Possible step",
    steps: [
      {
        number: "01",
        title: "Start with a Question",
        description:
          "Think about what you would like to understand or grow.",
        icon: "MessageCircle",
      },
      {
        number: "02",
        title: "Explore the Basics",
        description:
          "Choose a hydroponics topic and build knowledge at your own pace.",
        icon: "MapPinned",
      },
      {
        number: "03",
        title: "Learn by Growing",
        description:
          "Consider how real growing experiences can make ideas practical.",
        icon: "PanelsTopLeft",
      },
      {
        number: "04",
        title: "Ask What's Available",
        description:
          "Contact Green Pasture directly to confirm products, learning opportunities, and availability.",
        icon: "Wrench",
      },
    ],
    cta: {
      label: "Contact Green Pasture",
      href: "#contact",
    },
  },
  contact: {
    eyebrow: "Contact",
    heading: "Connect with Green Pasture.",
    description:
      "Green Pasture Hydroponics Supply is located in Guiguinto, Bulacan. Contact the business directly for information about current products and availability. This website concept's inquiry form is preview-only and does not send or store information.",
    location: {
      label: "Location",
      value: "Guiguinto, Bulacan, Philippines",
    },
    phone: {
      label: "Phone",
      value: "0961 384 2788",
      href: "tel:+639613842788",
    },
    socialLinks: [
      {
        label: "Facebook",
        href: "https://bit.ly/47HEaba",
        icon: "facebook",
      },
    ],
  },
  inquiryForm: {
    heading: "Get in touch — preview only",
    requiredFieldsIntroduction: "Fields marked * are required.",
    fields: {
      fullName: { label: "Full Name", required: true },
      contactNumber: { label: "Contact Number", required: true },
      location: { label: "Location", required: true },
      propertyType: { label: "Growing Context", optionalLabel: "(optional)" },
      service: { label: "Learning Topic", optionalLabel: "(optional)" },
      message: { label: "Questions or Growing Goals", optionalLabel: "(optional)" },
    },
    propertyTypes: {
      placeholder: "Select a growing context",
      options: ["Home", "School or community", "Other"],
    },
    servicePlaceholder: "Select a learning topic",
    previewDisclosure:
      "Preview only. This form does not send or store your information and is not connected to Green Pasture.",
    validationMessage:
      "Preview only: your information has not been sent or stored and Green Pasture has not been contacted.",
    submitLabel: "Preview only — not sent",
  },
  footer: {
    navigationHeading: "Explore",
    contactHeading: "Contact",
    copyrightText:
      "Unofficial website concept for design discussion. Not an authorized business website.",
  },
  seo: {
    title: "Green Pasture Hydroponics Supply | Learning & Growth",
    description:
      "A Green Pasture Hydroponics Supply website concept focused on practical hydroponics, learning, and growth.",
    language: "en",
  },
} satisfies SiteConfig;
