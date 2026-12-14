import { SITE_URL, profile } from "@/config/profile";

export default function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: profile.name,
      alternateName: profile.alternateName,
      jobTitle: profile.role,
      url: `${SITE_URL}/`,
      image: profile.image,
      email: profile.email,
      description: profile.summary,
      sameAs: [profile.links.github, profile.links.linkedin],
      knowsAbout: profile.knowsAbout,
    },
  };

  return (
    <script
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      type="application/ld+json"
    />
  );
}
