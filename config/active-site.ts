import { bellaEnergySolarConfig } from "@/config/site";
import { suncrestSolarSolutionsConfig } from "@/config/suncrest";
import type { SiteConfig } from "@/types/site";

const siteConfigs = {
  bella: bellaEnergySolarConfig,
  suncrest: suncrestSolarSolutionsConfig,
} satisfies Record<string, SiteConfig>;

type SiteKey = keyof typeof siteConfigs;

const activeSiteKey: SiteKey = "bella";

export const activeSiteConfig: SiteConfig = siteConfigs[activeSiteKey];
