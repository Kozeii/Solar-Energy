import type { SiteConfig, SiteService } from "@/types/site";

const navigation = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const services = [
  {
    title: "Solar Engineering and Design",
    description:
      "Engineering and design considerations for solar energy systems.",
    icon: "PanelsTopLeft",
  },
  {
    title: "Installation Supervision",
    description: "Supervision support during solar energy system installation.",
    icon: "HardHat",
  },
  {
    title: "Drone Mapping and Site Modeling",
    description: "Drone-based mapping and site modeling for solar projects.",
    icon: "Map",
  },
  {
    title: "Maintenance and Technical Support",
    description: "Maintenance and technical support for solar energy systems.",
    icon: "Wrench",
  },
  {
    title: "Performance Diagnostics",
    description: "Diagnostic review of solar system performance.",
    icon: "Activity",
  },
  {
    title: "System Integration",
    description: "Integration of solar energy system components.",
    icon: "Blocks",
  },
  {
    title: "Energy Assessment",
    description: "Assessment of energy needs in relation to solar projects.",
    icon: "ChartNoAxesColumnIncreasing",
  },
] satisfies SiteService[];

export const bellaEnergySolarConfig = {
  identity: {
    name: "Bella Energy Solar",
    tagline: "Solar engineering, design, and energy solutions.",
  },
  theme: {
    colorScheme: "light",
    colors: {
      primary: "#174D38",
      accent: "#D9A928",
      background: "#F7F8F5",
      foreground: "#202923",
      white: "#FFFFFF",
    },
  },
  navigation: {
    primary: navigation,
    headerCta: {
      label: "Get a Consultation",
      href: "#contact",
    },
  },
  hero: {
    heading: {
      primary: "Solar energy,",
      accent: "engineered for your site.",
    },
    description:
      "Bella Energy Solar offers engineering and design, site modeling, installation supervision, and technical support for solar energy projects.",
    location: "Santa Maria, Bulacan",
    primaryCta: {
      label: "Get a Consultation",
      href: "#contact",
    },
    secondaryCta: {
      label: "Explore Our Services",
      href: "#services",
    },
    image: {
      src: "/clients/bella-energy-solar/images/rooftop-solar-panels-pexels.jpg",
      alt: "Rows of rooftop solar panels on a tiled residential roof",
      caption:
        "Illustrative rooftop solar image—not a Bella Energy Solar installation.",
      credit: {
        photographer: "Lena Netkach",
        platform: "Pexels",
        sourceUrl:
          "https://www.pexels.com/photo/solar-panels-on-tiled-roofs-in-residential-area-38021376/",
      },
    },
  },
  about: {
    eyebrow: "About Bella Energy Solar",
    heading: "Engineering solar solutions with purpose.",
    description:
      "Bella Energy Solar is a solar engineering and energy solutions business based in Santa Maria, Bulacan, Philippines. Its advertised services include engineering and design, site modeling, installation supervision, and technical support.",
    focusHeading: "Business focus",
    focusAreas: [
      "Solar engineering and design",
      "Drone mapping and site modeling",
      "Installation supervision",
      "Maintenance and technical support",
    ],
    image: {
      src: "/clients/bella-energy-solar/images/solar-engineers-site-assessment-pexels.jpg",
      alt: "Two site professionals in hard hats reviewing plans beside solar panels",
      caption:
        "Illustrative site-assessment photo—not a Bella Energy Solar project.",
      credit: {
        photographer: "Gustavo Fring",
        platform: "Pexels",
        sourceUrl:
          "https://www.pexels.com/photo/electricians-inspecting-the-solar-panels-4254169/",
      },
    },
    cta: {
      label: "Explore Our Services",
      href: "#services",
    },
  },
  services: {
    heading: "Solar solutions, thoughtfully engineered.",
    introduction:
      "Based in Santa Maria, Bulacan, Bella Energy Solar offers engineering, design, installation supervision, and technical support services for solar energy projects.",
    items: services,
    cta: {
      label: "Discuss Your Solar Project",
      href: "#contact",
    },
  },
  projects: {
    presentation: "illustrative",
    eyebrow: "Project Gallery",
    heading: "Solar Project Examples",
    introduction:
      "Explore illustrative residential, commercial, and site-assessment imagery.",
    disclaimer:
      "Illustrative examples only. These are not actual Bella Energy Solar projects.",
    items: [
      {
        title: "Residential Solar Installation",
        description:
          "Rooftop panels on a suburban home, shown as an example of a residential solar installation.",
        category: "Residential",
        image: {
          src: "/clients/bella-energy-solar/images/residential-solar-example-pexels.jpg",
          alt: "Solar panels on the tiled roof of a suburban home with a neighborhood in the background",
          credit: {
            photographer: "Robert So",
            platform: "Pexels",
            sourceUrl:
              "https://www.pexels.com/photo/a-house-with-solar-panel-on-the-roof-12243093/",
          },
        },
      },
      {
        title: "Commercial Solar Installation",
        description:
          "An aerial view of solar panels arranged across a commercial rooftop.",
        category: "Commercial",
        image: {
          src: "/clients/bella-energy-solar/images/commercial-solar-example-pexels.jpg",
          alt: "Aerial view of solar panels covering the roof of a commercial building",
          credit: {
            photographer: "Kindel Media",
            platform: "Pexels",
            sourceUrl:
              "https://www.pexels.com/photo/solar-panels-on-a-rooftop-9799994/",
          },
        },
      },
      {
        title: "Solar Site Assessment",
        description:
          "A technician checks solar panels and reviews site conditions in an illustrative assessment scene.",
        category: "Site Assessment",
        image: {
          src: "/clients/bella-energy-solar/images/solar-site-assessment-example-pexels.jpg",
          alt: "Solar technician in safety gear inspecting a panel while holding site documents",
          credit: {
            photographer: "Gustavo Fring",
            platform: "Pexels",
            sourceUrl:
              "https://www.pexels.com/photo/solar-technician-inspecting-solar-panel-4254171/",
          },
        },
      },
    ],
  },
  customerJourney: {
    label: "Proposed customer journey",
    heading: "A clearer path to your solar project.",
    introduction:
      "From understanding your requirements to engineering, design, and project support, explore the proposed journey toward your solar project.",
    stepLabel: "Step",
    steps: [
      {
        number: "01",
        title: "Discuss Your Requirements",
        description:
          "Understand the customer's property, energy needs, and project goals.",
        icon: "MessageCircle",
      },
      {
        number: "02",
        title: "Assess the Site",
        description:
          "Consider site conditions and energy requirements through assessment and site modeling.",
        icon: "MapPinned",
      },
      {
        number: "03",
        title: "Engineer and Design",
        description:
          "Develop the solar engineering and design approach for the proposed project.",
        icon: "PanelsTopLeft",
      },
      {
        number: "04",
        title: "Project Support",
        description: "Provide installation supervision and technical support.",
        icon: "Wrench",
      },
    ],
    cta: {
      label: "Start Your Solar Project",
      href: "#contact",
    },
  },
  contact: {
    eyebrow: "Contact",
    heading: "Let's discuss your solar project.",
    description:
      "Have a project in mind? Share your requirements and let Bella Energy Solar know how they can assist.",
    location: {
      label: "Location",
      value: "Santa Maria, Bulacan, Philippines",
    },
  },
  inquiryForm: {
    heading: "Project inquiry",
    requiredFieldsIntroduction: "Fields marked * are required.",
    fields: {
      fullName: { label: "Full Name", required: true },
      contactNumber: { label: "Contact Number", required: true },
      location: { label: "Location", required: true },
      propertyType: { label: "Property Type", optionalLabel: "(optional)" },
      service: { label: "Service Interested In", optionalLabel: "(optional)" },
      message: { label: "Message", optionalLabel: "(optional)" },
    },
    propertyTypes: {
      placeholder: "Select a property type",
      options: ["Residential", "Commercial", "Industrial", "Other"],
    },
    servicePlaceholder: "Select a service",
    previewDisclosure:
      "This preview form validates required fields in your browser but does not send inquiries.",
    validationMessage:
      "This form is not connected to an inquiry service, so your information has not been sent.",
    submitLabel: "Send Inquiry",
  },
  footer: {
    navigationHeading: "Navigation",
    contactHeading: "Contact",
    copyrightText: "All rights reserved.",
  },
  seo: {
    title: "Bella Energy Solar | Solar Engineering & Design",
    description:
      "Bella Energy Solar offers solar engineering, design, site modeling, installation supervision, and technical support in Santa Maria, Bulacan, Philippines.",
    language: "en",
  },
} satisfies SiteConfig;
