import type { Metadata } from 'next';
import HomeContent from '@/components/home-content';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const organisation = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/images/concern-logo.png`,
  description: SITE.description,
  email: SITE.email,
  telephone: SITE.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Zonta Resource Centre, No.5, 3rd Street, Manikam Nagar, Noothancheri, Madambakam',
    addressLocality: 'Chennai',
    postalCode: '600126',
    addressCountry: 'IN',
  },
  sameAs: SITE.socials,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation).replace(/</g, '\\u003c') }}
      />
      <HomeContent />
    </>
  );
}
