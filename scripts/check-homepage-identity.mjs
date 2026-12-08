import { readFileSync } from "node:fs";
import { join } from "node:path";

const expectedSiteNames = {
  bella: "Bella Energy Solar",
  amgarcia: "AMGarcia Architectural Design Studio",
  rta: "RTA Aircon & Solar Energy Services",
  suncrest: "Suncrest Solar Solutions",
  securedtek: "Securedtek Solar PH",
  "tri-silver": "Tri-Silver Builders Inc.",
};

const variant = process.env.SITE_VARIANT;

if (!variant || !Object.hasOwn(expectedSiteNames, variant)) {
  throw new Error(
    `Cannot verify homepage identity for SITE_VARIANT "${variant ?? "<unset>"}". Expected one of: ${Object.keys(expectedSiteNames).join(", ")}.`,
  );
}

const html = readFileSync(
  join(process.cwd(), ".next", "server", "app", "index.html"),
  "utf8",
);
const titleMatch = html.match(/<title>(.*?)<\/title>/s);

if (!titleMatch) {
  throw new Error("Generated homepage has no <title> element.");
}

const title = titleMatch[1].replaceAll("&amp;", "&");
const expectedName = expectedSiteNames[variant];

if (!title.startsWith(expectedName)) {
  throw new Error(
    `Homepage identity mismatch for SITE_VARIANT "${variant}": expected title to start with "${expectedName}", got "${title}".`,
  );
}

if (!html.replaceAll("&amp;", "&").includes(expectedName)) {
  throw new Error(
    `Homepage markup for SITE_VARIANT "${variant}" does not contain "${expectedName}".`,
  );
}

console.log(`Homepage identity verified for ${variant}: ${title}`);
