import { getSiteConfig } from "@/config/site-registry";
import type { SiteConfig } from "@/types/site";

export const activeSiteConfig: SiteConfig = getSiteConfig(
  process.env.SITE_VARIANT,
);
