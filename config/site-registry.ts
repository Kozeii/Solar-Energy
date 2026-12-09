import { bellaEnergySolarConfig } from "@/config/site";
import { amgarciaConfig } from "@/config/amgarcia";
import { rtaSolarConfig } from "@/config/rta";
import { securedtekSolarConfig } from "@/config/securedtek";
import { suncrestSolarSolutionsConfig } from "@/config/suncrest";
import { triSilverConfig } from "@/config/tri-silver";
import { greenPastureConfig } from "@/config/green-pasture";
import type { SiteConfig } from "@/types/site";

export const siteRegistry = {
  bella: bellaEnergySolarConfig,
  amgarcia: amgarciaConfig,
  rta: rtaSolarConfig,
  suncrest: suncrestSolarSolutionsConfig,
  securedtek: securedtekSolarConfig,
  "tri-silver": triSilverConfig,
  "green-pasture": greenPastureConfig,
} satisfies Record<string, SiteConfig>;

export type SiteVariant = keyof typeof siteRegistry;

function isSiteVariant(value: string | undefined): value is SiteVariant {
  return (
    typeof value === "string" &&
    Object.prototype.hasOwnProperty.call(siteRegistry, value)
  );
}

export function getSiteConfig(variant: string | undefined): SiteConfig {
  if (!isSiteVariant(variant)) {
    throw new Error(
      `Missing or invalid SITE_VARIANT "${variant ?? "<unset>"}". Expected one of: ${Object.keys(siteRegistry).join(", ")}.`,
    );
  }

  return siteRegistry[variant];
}
