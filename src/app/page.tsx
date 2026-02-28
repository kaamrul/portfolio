import { Navbar } from "@/components/Navbar";
import { Home } from "@/components/Home";
import { site } from "@/lib/site";
import { data } from "@/lib/data";

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: "Software Engineer / Laravel Developer",
    url: site.url,
    email: `mailto:${site.email}`,
    telephone: site.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Gazipur",
      addressRegion: "Dhaka",
      addressCountry: "BD",
    },
    homeLocation: { "@type": "Place", name: site.location },
    worksFor: [{ "@type": "Organization", name: "OPTICODEX" }],
    knowsAbout: data.keywords,
    sameAs: [site.social.github, site.social.linkedin].filter(Boolean),
  };

  return (
    <>
      <Navbar />
      <Home />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}