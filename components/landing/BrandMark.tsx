"use client";

import Image from "next/image";
import { useState } from "react";
import type { SiteConfig } from "@/types/site";

type BrandMarkProps = {
  identity: SiteConfig["identity"];
  imageClassName: string;
};

export default function BrandMark({
  identity,
  imageClassName,
}: BrandMarkProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const logoSrc = identity.logo?.src.trim();

  if (!logoSrc || imageFailed) {
    return identity.name;
  }

  return (
    <Image
      alt={identity.logo?.alt.trim() || `${identity.name} logo`}
      className={imageClassName}
      height={identity.logo?.height ?? 72}
      onError={() => setImageFailed(true)}
      src={logoSrc}
      width={identity.logo?.width ?? 240}
    />
  );
}
