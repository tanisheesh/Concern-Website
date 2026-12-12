import { SITE } from '@/lib/site';

const page = (title: string, path: string, about: string) => `- [${title}](${SITE.url}${path}): ${about}`;

const LLMS_TXT = `# ${SITE.name}

> ${SITE.description} Based in Chennai, India.

## Key Pages

${[
  page('Home', '/', 'About CONCERN, vision, mission, committee and facilities.'),
  page('Therapies', '/therapy', 'Detoxification, psychotherapy, group and family counselling.'),
  page('Self-Assessments', '/assessments', 'Confidential questionnaires about alcohol use.'),
  page('MoSJE NAPDDR Scheme', '/mosje', 'Free District De-Addiction Centre facilities.'),
  page('Sanctuary', '/sanctuary', 'Acute psychiatric, geriatric and palliative care.'),
  page('Training', '/training', 'Staff training, internships and training programmes.'),
  page('Our Team', '/our-team', 'Medical team, staff and supporters.'),
  page('Gallery', '/gallery', 'Photos and videos of programmes and events.'),
  page('Annual Reports & ITR', '/annual-reports-and-itr', 'Published financial documents.'),
  page('Contact Us', '/contact-us', 'Enquiries and admissions.'),
].join('\n')}

## Contact

- Phone: ${SITE.phone}
- Email: ${SITE.email}
`;

export function GET() {
  return new Response(LLMS_TXT, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
