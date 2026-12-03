import { bellaEnergySolarConfig } from "@/config/site";
import { rtaSolarConfig } from "@/config/rta";
import { suncrestSolarSolutionsConfig } from "@/config/suncrest";
import type { SiteConfig } from "@/types/site";

const siteConfigs = {
  bella: bellaEnergySolarConfig,
  suncrest: suncrestSolarSolutionsConfig,
  rta: rtaSolarConfig,
} satisfies Record<string, SiteConfig>;

type SiteKey = keyof typeof siteConfigs;

const activeSiteKey: SiteKey = "bella";

export const activeSiteConfig: SiteConfig = siteConfigs[activeSiteKey];
