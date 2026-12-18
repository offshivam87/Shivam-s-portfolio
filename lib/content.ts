/**
 * Turns data/portfolio.ts into JSON-LD and Markdown (llms.txt, llms-full.txt, index.md),
 * so search engines, AI crawlers and the page all read the same facts.
 */
import {
  bts,
  craft,
  credits,
  education,
  experience,
  journey,
  origin,
  person,
  projects,
  site,
  sites,
  socials,
  stack,
  vzualvibe,
  work,
  workflow,
} from "@/data/portfolio";
import { isTodo, shown } from "./show";

const abs = (path: string) => new URL(path, site.url).toString();

export function personJsonLd() {
  const knowsAbout = [...craft.skills, ...Object.values(stack).flat()];
  const graph = [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: person.name,
      givenName: person.firstName,
      familyName: person.lastName,
      jobTitle: person.roles.join(", "),
      description: person.summary,
      image: abs("/images/about-portrait.jpg"),
      url: site.url,
      email: `mailto:${person.email}`,
      sameAs: socials.map((s) => s.href),
      knowsAbout: Array.from(new Set(knowsAbout)),
      homeLocation: { "@type": "Place", name: person.location },
      address: { "@type": "PostalAddress", ...site.address },
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Sikkim Professional University" },
        { "@type": "EducationalOrganization", name: "Sheryians Coding School" },
      ],
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        name: "Job Ready Cohort — Certificate of Completion",
        recognizedBy: { "@type": "Organization", name: "Sheryians Coding School" },
        dateCreated: "2025-12-11",
      },
      worksFor: [
        { "@id": `${site.url}/#business` },
        { "@type": "Organization", "@id": `${vzualvibe.url}/#business`, name: vzualvibe.name, url: vzualvibe.url },
      ],
      workLocation: { "@type": "Place", name: "Gorakhpur, Uttar Pradesh, India", address: { "@type": "PostalAddress", ...site.address } },
    },
    // local business: what Google uses for "video editor in Gorakhpur" style searches
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#business`,
      name: `${vzualvibe.name} by ${person.name}`,
      alternateName: [vzualvibe.name, `${person.name}, video editor & website developer`],
      description: site.description,
      url: site.url,
      image: abs("/opengraph-image.jpg"),
      logo: abs("/logos/vzualvibe.png"),
      email: person.email,
      telephone: vzualvibe.phone,
      foundingDate: vzualvibe.founded,
      priceRange: "₹₹",
      founder: { "@id": `${site.url}/#person` },
      parentOrganization: { "@id": `${vzualvibe.url}/#business` },
      hasMap: `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}`,
      address: { "@type": "PostalAddress", ...site.address },
      geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
      areaServed: [
        { "@type": "City", name: "Gorakhpur" },
        { "@type": "State", name: "Uttar Pradesh" },
        { "@type": "Country", name: "India" },
        "Worldwide",
      ],
      knowsLanguage: ["en", "hi"],
      sameAs: [vzualvibe.url, vzualvibe.instagram, ...socials.map((s) => s.href)],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: [
          "Video editing (Reels, Shorts, YouTube)",
          "Motion graphics",
          "Website design and development",
          "Social media management",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, areaServed: "Gorakhpur, India and worldwide" } })),
      },
    },
    // tells Google the home page is a profile of a person, which earns the name a richer result
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#profile`,
      url: site.url,
      name: site.title,
      description: site.description,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${site.url}/#website` },
      mainEntity: { "@id": `${site.url}/#person` },
      about: { "@id": `${site.url}/#business` },
      primaryImageOfPage: abs("/images/about-portrait.jpg"),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: person.name,
      description: site.description,
      inLanguage: "en",
      author: { "@id": `${site.url}/#person` },
    },
    ...work.map((w) => ({
      "@type": "VideoObject",
      name: w.title,
      description: [w.brief, w.did].filter(Boolean).join(" "),
      thumbnailUrl: abs(w.poster),
      contentUrl: abs(w.video),
      uploadDate: "2026-12-14", // TODO: replace with real publish dates when known
      creator: { "@id": `${site.url}/#person` },
    })),
    ...sites
      .filter((s) => s.live)
      .map((s) => ({
        "@type": "CreativeWork",
        name: s.name,
        description: s.description,
        url: s.live,
        creator: { "@id": `${site.url}/#person` },
      })),
  ];
  return { "@context": "https://schema.org", "@graph": graph };
}

export function llmsTxt() {
  return `# ${person.name}

> ${person.name} is a ${person.roles.join(", ").toLowerCase()} from ${person.location}. ${person.summary} About 2.5 years of video editing (agency roles and freelance), hundreds of videos edited, four live client websites, and founder of ${vzualvibe.name}, an online video and web agency.

Based in ${site.address.streetAddress}, ${site.address.addressLocality} ${site.address.postalCode}, ${site.address.addressRegion}, India. Works with businesses in Gorakhpur in person and with clients across India and abroad online. Agency website: ${vzualvibe.url}

## Sections

- [About / Origin](${site.url}/#origin): where I come from and why I do both editing and code
- [The craft](${site.url}/#craft): editing skills, tools and numbers
- [Video work](${site.url}/#work): reels, edits and motion design pieces
- [Web projects](${site.url}/#code): live client websites, full-stack and AI projects, tech stack
- [VzualVibe](${site.url}/#vzualvibe): my agency and its services
- [Experience](${site.url}/#journey): roles, education and certification
- [Contact](${site.url}/#contact): email and social links

## Full content

- [llms-full.txt](${site.url}/llms-full.txt): the whole portfolio as one Markdown file
- [index.md](${site.url}/index.md): Markdown version of the homepage
`;
}

export function fullMarkdown() {
  const L: string[] = [];
  L.push(`# ${person.name} — ${person.roles.join(", ")}`, "");
  L.push(`> ${person.tagline}`, "");
  L.push(person.summary, "");
  L.push(`- Location: ${person.location}`);
  L.push(`- Email: ${person.email}`);
  socials.forEach((s) => L.push(`- ${s.label}: ${s.href}`));
  L.push(`- Status:`, "");

  L.push("## About", "", origin.body, "");

  L.push("## Video editing & motion", "");
  L.push(`Skills: ${craft.skills.join(", ")}.`, "");
  L.push(`Tools: ${craft.tools.edit.join(", ")}.`, "");
  L.push("### Selected work", "");
  work.forEach((w) => {
    const meta = [w.role, shown(w.client), w.platform, shown(w.year), shown(w.metric)].filter(Boolean).join(" · ");
    L.push(`- **${w.title}** (${w.category === "motion" ? "motion design" : "edit"}, ${w.aspect.replace("/", ":")}) — ${meta}. ${w.did}`);
  });
  L.push("");

  L.push("## Web development", "", "### Live client websites", "");
  sites.forEach((s) => {
    const links = [s.live && `[live](${s.live})`, s.repo && `[GitHub](${s.repo})`].filter(Boolean).join(" · ");
    L.push(`- **${s.name}** — ${s.kind}. ${s.description} ${links}`);
  });
  L.push("", "### Full-stack & AI projects", "");
  projects.forEach((p) => {
    const links = [p.live && `[live](${p.live})`, p.repo && `[GitHub](${p.repo})`].filter(Boolean).join(" · ");
    L.push(`- **${p.name}** — ${isTodo(p.description) ? "" : p.description} Stack: ${p.stack.join(", ")}. ${links}`);
    p.bullets.forEach((b) => L.push(`  - ${b}`));
  });
  L.push("", "### Tech stack", "");
  Object.entries(stack).forEach(([g, list]) => L.push(`- ${g}: ${list.join(", ")}`));
  L.push("");

  L.push(`## ${vzualvibe.name}`, "", vzualvibe.intro, "", `Mission: ${vzualvibe.mission}.`, "", `Website: ${vzualvibe.url}`, "");
  vzualvibe.services.forEach((s) => L.push(`- **${s.title}** — ${s.body}`));
  L.push("");

  L.push("## How I work", "");
  workflow.forEach((s, i) => L.push(`${i + 1}. **${s.step}** — ${s.line}`));
  L.push("");

  L.push("## Experience", "");
  experience.forEach((x) => {
    L.push(`- **${x.role}, ${x.org}** (${[shown(x.from), x.to].filter(Boolean).join(" – ")}, ${x.place}) — ${x.body}`);
  });
  L.push("", "## Education & certification", "");
  education.forEach((e) => L.push(`- **${e.title}**, ${e.org} — ${e.detail}`));
  L.push("", "## What's next", "", journey.aspiration, "");
  L.push(`Currently: ${journey.currently.join("; ")}.`, "");
  L.push("## Contact", "", `${credits.cta.join(" ")} ${credits.note}`, "", `Email: ${person.email}`, "");
  void bts;
  return L.join("\n");
}
