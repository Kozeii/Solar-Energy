import { bellaEnergySolarConfig } from "@/config/site";
import { rtaSolarConfig } from "@/config/rta";
import { suncrestSolarSolutionsConfig } from "@/config/suncrest";
import type { SiteConfig } from "@/types/site";

type SiteVariant = "bella" | "rta" | "suncrest";

const siteConfigs = {
  bella: bellaEnergySolarConfig,
  suncrest: suncrestSolarSolutionsConfig,
  rta: rtaSolarConfig,
} satisfies Record<SiteVariant, SiteConfig>;

const siteVariant = process.env.SITE_VARIANT;

if (
  siteVariant !== "bella" &&
  siteVariant !== "rta" &&
  siteVariant !== "suncrest"
) {
  throw new Error(
    `Missing or invalid SITE_VARIANT "${siteVariant ?? "<unset>"}". Expected "bella", "rta", or "suncrest".`,
  );
}

export const activeSiteConfig: SiteConfig = siteConfigs[siteVariant];
