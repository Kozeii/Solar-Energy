import { Fragment } from "react";
import About from "@/components/landing/About";
import ClientLogos from "@/components/landing/ClientLogos";
import SolarPackages from "@/components/landing/SolarPackages";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import Navbar from "@/components/landing/Navbar";
import Projects from "@/components/landing/Projects";
import Services from "@/components/landing/Services";
import { activeSiteConfig } from "@/config/active-site";
import type { SiteHomepageSection } from "@/types/site";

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
  if (config.clientLogos?.length) {
    renderedSectionIds.add("client-logos");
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
  const defaultSectionOrder: SiteHomepageSection[] = config.solarPackages
    ? ["solarPackages", "services", "about", "customerJourney", "projects"]
    : ["services", "about", "projects", "customerJourney"];
  const sectionOrder = (
    config.homepageSectionOrder ?? defaultSectionOrder
  ).filter((section) => {
    if (section === "clientLogos") {
      return Boolean(config.clientLogos?.length);
    }
    if (section === "solarPackages") {
      return Boolean(config.solarPackages);
    }
    if (section === "projects") {
      return Boolean(config.projects);
    }
    return true;
  });

  function renderSection(section: SiteHomepageSection) {
    switch (section) {
      case "clientLogos":
        return <ClientLogos logos={config.clientLogos ?? []} />;
      case "solarPackages":
        return config.solarPackages ? (
          <SolarPackages content={config.solarPackages} />
        ) : null;
      case "services":
        return <Services content={config.services} />;
      case "about":
        return <About content={config.about} />;
      case "projects":
        return <Projects content={config.projects} />;
      case "customerJourney":
        return <HowItWorks content={config.customerJourney} />;
    }
  }

  return (
    <>
      <Navbar
        identity={config.identity}
        navigation={navigation}
        cta={headerCta}
      />
      <main id="main-content" tabIndex={-1}>
        <Hero content={config.hero} />
        {sectionOrder.map((section) => (
          <Fragment key={section}>{renderSection(section)}</Fragment>
        ))}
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
