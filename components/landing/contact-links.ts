import type { SiteContactDetail } from "@/types/site";

function isValidEmailAddress(value: string): boolean {
  const email = value.trim();
  const atIndex = email.indexOf("@");

  if (
    atIndex <= 0 ||
    atIndex !== email.lastIndexOf("@") ||
    atIndex === email.length - 1 ||
    /\s/.test(email)
  ) {
    return false;
  }

  const localPart = email.slice(0, atIndex);
  const domain = email.slice(atIndex + 1);
  const domainLabels = domain.split(".");
  const topLevelDomain = domainLabels[domainLabels.length - 1] ?? "";

  return (
    email.length <= 254 &&
    localPart.length <= 64 &&
    /^[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+)*$/.test(
      localPart,
    ) &&
    domain.length <= 253 &&
    domainLabels.length >= 2 &&
    topLevelDomain.length >= 2 &&
    domainLabels.every(
      (label) =>
        label.length <= 63 &&
        /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/.test(label),
    )
  );
}

function isValidPhoneHref(href: string): boolean {
  const phone = href.slice(4).split(";")[0];
  return /^[\d+().\-\s]+$/.test(phone) && /\d/.test(phone);
}

export function getContactPhoneHref(
  detail?: SiteContactDetail | null,
): string | undefined {
  const configuredHref = detail?.href?.trim();
  if (
    configuredHref?.toLowerCase().startsWith("tel:") &&
    isValidPhoneHref(configuredHref)
  ) {
    return configuredHref;
  }

  const phone = detail?.value.trim().replace(/[^\d+]/g, "");
  return phone && /\d/.test(phone) ? `tel:${phone}` : undefined;
}

export function getContactEmailHref(
  detail?: SiteContactDetail | null,
): string | undefined {
  const configuredHref = detail?.href?.trim();
  const configuredAddress = configuredHref
    ?.match(/^mailto:([^?]+)/i)?.[1]
    ?.trim();

  if (
    configuredHref &&
    configuredAddress &&
    isValidEmailAddress(configuredAddress)
  ) {
    return configuredHref;
  }

  const email = detail?.value.trim();
  return email && isValidEmailAddress(email) ? `mailto:${email}` : undefined;
}

export function normalizeWebContactHref(
  href?: string | null,
): string | undefined {
  const normalizedHref = href?.trim();
  if (!normalizedHref) {
    return undefined;
  }

  try {
    const url = new URL(normalizedHref);
    if (
      (url.protocol === "http:" || url.protocol === "https:") &&
      url.hostname &&
      !url.username &&
      !url.password
    ) {
      return normalizedHref;
    }
  } catch (error) {
    if (!(error instanceof TypeError)) {
      throw error;
    }
  }

  return undefined;
}
