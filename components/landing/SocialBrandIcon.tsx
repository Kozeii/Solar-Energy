import type { SiteSocialLink } from "@/types/site";

type SocialBrand = NonNullable<SiteSocialLink["icon"]>;

export default function SocialBrandIcon({ icon }: { icon: SocialBrand }) {
  if (icon === "facebook") {
    return (
      <svg
        aria-hidden="true"
        className="size-6 shrink-0"
        focusable="false"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="12" fill="#1877F2" />
        <path
          d="M13.4 21v-8.2h2.75l.41-3.2H13.4V7.55c0-.93.26-1.56 1.6-1.56h1.7V3.13c-.29-.04-1.34-.13-2.56-.13-2.54 0-4.28 1.55-4.28 4.4v2.2H7v3.2h2.86V21h3.54Z"
          fill="#fff"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className="size-6 shrink-0"
      focusable="false"
      viewBox="0 0 24 24"
    >
      <path
        d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.7 31.7 0 0 0 0 12a31.7 31.7 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.7 31.7 0 0 0 24 12a31.7 31.7 0 0 0-.5-5.8Z"
        fill="#f00"
      />
      <path d="m9.6 15.6 6.4-3.6-6.4-3.6v7.2Z" fill="#fff" />
    </svg>
  );
}
