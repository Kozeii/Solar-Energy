export type SupportedIconKey =
  | "Activity"
  | "Blocks"
  | "ChartNoAxesColumnIncreasing"
  | "HardHat"
  | "Map"
  | "MapPinned"
  | "MessageCircle"
  | "PanelsTopLeft"
  | "Wrench";

export type ServiceIconKey = Exclude<
  SupportedIconKey,
  "MapPinned" | "MessageCircle"
>;

export type JourneyIconKey = Extract<
  SupportedIconKey,
  "MapPinned" | "MessageCircle" | "PanelsTopLeft" | "Wrench"
>;

export type SiteImageCredit = {
  photographer: string;
  platform: string;
  sourceUrl: string;
};

export type SiteImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
  credit?: SiteImageCredit;
};

export type SiteCta = {
  label: string;
  href: string;
};

export type SiteHomepageSection =
  | "clientLogos"
  | "solarPackages"
  | "services"
  | "about"
  | "projects"
  | "customerJourney";

export type SiteNavigationItem = {
  label: string;
  href: string;
};

export type SiteSocialLink = SiteNavigationItem & {
  icon?: "facebook" | "youtube";
};

export type SiteClientLogo = {
  name: string;
  image: SiteImage;
};

export type SiteBusinessHoursRange = {
  open: string;
  close: string;
  confirmation?: "pending";
};

export type SiteBusinessHoursDay =
  | SiteBusinessHoursRange
  | { closed: true };

export type SiteBusinessHours = {
  timeZone: string;
  mondayToFriday?: SiteBusinessHoursDay;
  saturday?: SiteBusinessHoursDay;
  sunday?: SiteBusinessHoursDay;
};

export type ProjectCategory =
  | "BDO"
  | "Design and Build Services"
  | "Duro-Last"
  | "Interior"
  | "Interior Design Proposals"
  | "Mechanical Works"
  | "Proposed Designs"
  | "Roofing Project"
  | "Residential"
  | "Renovation"
  | "Solar Lighting"
  | "Commercial";

export type SiteContactDetail = {
  label: string;
  value: string;
  href?: string;
};

export type SiteService = {
  title: string;
  description?: string;
  icon: ServiceIconKey;
};

export type ProjectCard = {
  title: string;
  description?: string;
  category?: string;
  categories?: ProjectCategory[];
  status?: "proposal";
  image?: SiteImage;
  images?: SiteImage[];
};

type ProjectGalleryBase = {
  eyebrow: string;
  heading: string;
  introduction: string;
  items: ProjectCard[];
  listingPath?: string;
  categories?: ProjectCategory[];
};

export type ProjectGalleryConfig = ProjectGalleryBase &
  (
    | { presentation: "illustrative"; disclaimer: string }
    | { presentation: "verified"; disclaimer?: string }
  );

export type SolarPackageItem = {
  systemSize: string;
  panelCount: number;
  pvCapacity: string;
};

export type SolarPackagesConfig = {
  eyebrow: string;
  heading: string;
  introduction: string;
  packageLabels: {
    systemSize: string;
    panelCount: string;
    pvCapacity: string;
  };
  items: SolarPackageItem[];
  inclusionHeading: string;
  inclusions: string[];
  technicalNotice: string;
  cta: SiteCta;
};

export type SiteDesignTokens = {
  layout?: {
    pageGutter?: string;
    contentWidth?: string;
    readingWidth?: string;
    sectionSpacing?: string;
    heroContentWidth?: string;
  };
  typography?: {
    sizes?: Partial<
      Record<"display" | "heading" | "title" | "body" | "small", string>
    >;
    lineHeights?: Partial<
      Record<
        "display" | "heading" | "title" | "body" | "small",
        string | number
      >
    >;
    weights?: Partial<
      Record<"normal" | "medium" | "semibold" | "bold" | "extrabold", number>
    >;
  };
  radii?: Partial<
    Record<"sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "button", string>
  >;
  effects?: {
    softShadow?: string;
  };
};

export type SiteConfig = {
  identity: {
    name: string;
    tagline: string;
    logo?: SiteImage;
    navbar?: {
      wordmark: string;
      subtitle?: string;
      layout?: "standard" | "compact";
    };
  };
  theme: {
    colorScheme: "light" | "dark";
    colors: {
      primary: `#${string}`;
      secondary?: `#${string}`;
      accent: `#${string}`;
      background: `#${string}`;
      surface?: `#${string}`;
      foreground: `#${string}`;
      white: `#${string}`;
    };
    designTokens?: SiteDesignTokens;
  };
  homepageSectionOrder?: SiteHomepageSection[];
  clientLogos?: SiteClientLogo[];
  navigation: {
    primary: SiteNavigationItem[];
    headerCta: SiteCta;
  };
  hero: {
    eyebrow?: string;
    heading: {
      primary: string;
      accent: string;
    };
    description: string;
    location: string;
    locationHref?: string;
    primaryCta: SiteCta;
    secondaryCta: SiteCta;
    image?: SiteImage;
    backgroundImage?: SiteImage;
  };
  about: {
    eyebrow: string;
    heading: string;
    description: string;
    focusHeading: string;
    focusAreas: string[];
    image?: SiteImage;
    imagePresentation?: "side-by-side" | "background";
    cta: SiteCta;
  };
  services: {
    heading: string;
    introduction: string;
    items: SiteService[];
    emptyMessage?: string;
    cta: SiteCta;
  };
  solarPackages?: SolarPackagesConfig;
  projects?: ProjectGalleryConfig;
  customerJourney: {
    label: string;
    heading: string;
    introduction: string;
    stepLabel: string;
    steps: {
      number: string;
      title: string;
      description: string;
      icon: JourneyIconKey;
    }[];
    cta: SiteCta;
  };
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
    location?: SiteContactDetail;
    phone?: SiteContactDetail;
    email?: SiteContactDetail;
    socialLinks?: SiteSocialLink[];
    businessHours?: SiteBusinessHours;
  };
  inquiryForm: {
    heading: string;
    requiredFieldsIntroduction: string;
    layout?: "single" | "multi-step";
    fields: {
      fullName: { label: string; required: boolean };
      contactNumber: { label: string; required: boolean };
      location: { label: string; required: boolean };
      propertyType: { label: string; optionalLabel: string };
      service: { label: string; optionalLabel: string };
      message: { label: string; optionalLabel: string };
    };
    scheduleFields?: {
      preferredDate: { label: string; optionalLabel: string };
      preferredTime: { label: string; optionalLabel: string };
      disclosure: string;
    };
    propertyTypes: {
      placeholder: string;
      options: string[];
    };
    servicePlaceholder: string;
    previewDisclosure: string;
    validationMessage: string;
    submitLabel: string;
  };
  footer: {
    navigationHeading: string;
    contactHeading: string;
    copyrightText: string;
  };
  seo: {
    title: string;
    description: string;
    language: string;
    siteUrl?: string;
  };
};
