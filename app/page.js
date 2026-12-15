import HomePage from '../components/HomePage';

export const metadata = {
  title: `Hurricane Food Packaging - Custom Food Packages & Branding Solutions Ruiru, Kenya`,
  description: `Hurricane Food Packaging offers low MOQ custom food package branding for restaurants, cafes, and ready food businesses. Greaseproof pouches, burger pouches, wrappers, and takeaway bags manufactured in Ruiru, Kenya.`,
  alternates: {
    canonical: 'https://hurricanefoodpackaging.co.ke'
  },
  icons: {
    icon: '/h.png',
    shortcut: '/h.png',
    apple: '/h.png',
  }
};

function generateJsonLd() {
  return {
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Hurricane Food Packaging",
      "alternateName": [
        "Hurricane Packaging",
        "Hurricane Food Packaging Kenya"
      ],
      "url": "https://hurricanefoodpackaging.co.ke",
      "logo": "https://hurricanefoodpackaging.co.ke/h.png",
      "foundingDate": "2025",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Ruiru Town",
        "streetAddress": "Nyongo Plaza",
        "addressCountry": "KE"
      },
      "description": `Hurricane Packaging is a company founded in 2025 with the intention to serve ambitious medium sized brands that want to express, grow and market their brand with reasonable budget without having to pour alot of effort and funds on high moqs and high risk production while maintaing the highest quality of work that brings them out as premium brands.`
    })
  };
}

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={generateJsonLd()}
      />
      <HomePage />
    </main>
  );
}
