import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/landing/Footer";
import Navbar from "@/components/landing/Navbar";
import Projects from "@/components/landing/Projects";
import { activeSiteConfig } from "@/config/active-site";

const siteConfig = activeSiteConfig;

export const metadata: Metadata = {
  title: `${siteConfig.identity.name} Projects`,
  description:
    siteConfig.projects?.introduction ?? siteConfig.seo.description,
};

export default function ProjectsPage() {
  const config = siteConfig;
  if (!config.projects?.listingPath) {
    notFound();
  }

  const navigation = config.navigation.primary.map((item) => ({
    ...item,
    href: item.href.startsWith("#") ? `/${item.href}` : item.href,
  }));
  const headerCta = {
    ...config.navigation.headerCta,
    href: config.navigation.headerCta.href.startsWith("#")
      ? `/${config.navigation.headerCta.href}`
      : config.navigation.headerCta.href,
  };

  return (
    <>
      <Navbar
        identity={config.identity}
        navigation={navigation}
        cta={headerCta}
      />
      <main id="main-content" tabIndex={-1}>
        <Projects
          content={config.projects}
          showAll
          interactiveFilters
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
