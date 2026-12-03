import About from "@/components/landing/About";
import SolarPackages from "@/components/landing/SolarPackages";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import Navbar from "@/components/landing/Navbar";
import Projects from "@/components/landing/Projects";
import Services from "@/components/landing/Services";
import { activeSiteConfig } from "@/config/active-site";

export default function Home() {
  const config = activeSiteConfig;
  const renderedSectionIds = new Set([
    "home",
    "about",
    "services",
    "how-it-works",
    "contact",
  ]);
  if (config.solarPackages) {
    renderedSectionIds.add("solar-packages");
  }
  if (config.projects) {
    renderedSectionIds.add("projects");
  }

  const isRenderedSectionHref = (href: string) =>
    href.startsWith("#") && renderedSectionIds.has(href.slice(1));
  const isConfiguredPhoneHref = (href: string) =>
    Boolean(config.contact.phone?.href && href === config.contact.phone.href);
  const navigation = config.navigation.primary.filter(({ href }) =>
    isRenderedSectionHref(href),
  );
  const inquiryServices = [
    ...config.services.items.map(({ title }) => title),
    ...(config.solarPackages?.items.map(
      ({ systemSize }) => `${systemSize} solar package`,
    ) ?? []),
  ];
  const headerCta =
    isRenderedSectionHref(config.navigation.headerCta.href) ||
    isConfiguredPhoneHref(config.navigation.headerCta.href)
    ? config.navigation.headerCta
    : undefined;

  return (
    <>
      <Navbar
        identity={config.identity}
        navigation={navigation}
        cta={headerCta}
      />
      <main id="main-content" tabIndex={-1}>
        <Hero content={config.hero} />
        {config.solarPackages && (
          <SolarPackages content={config.solarPackages} />
        )}
        <Services content={config.services} />
        <About content={config.about} />
        {config.solarPackages ? (
          <>
            <HowItWorks content={config.customerJourney} />
            <Projects content={config.projects} />
          </>
        ) : (
          <>
            <Projects content={config.projects} />
            <HowItWorks content={config.customerJourney} />
          </>
        )}
        <Contact
          content={config.contact}
          formConfig={config.inquiryForm}
          services={inquiryServices}
        />
      </main>
      <Footer
        identity={config.identity}
        content={config.footer}
        contact={config.contact}
        navigation={navigation}
      />
    </>
  );
}
