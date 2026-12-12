export type Album = { slug: string; title: string };

// Sections shown inside an album. Each one maps to a Drive folder with the same
// name as its title, inside the parent album's folder.
export const SUB_ALBUMS: Record<string, Album[]> = {
  'ministry-of-social-justice-and-empowerment': [
    { slug: 'international-day-against-drug-abuse', title: 'International Day Against Drug Abuse' },
    { slug: 'swachh-bharat-and-viksit-bharat', title: 'Swachh Bharat and Viksit Bharat' },
    { slug: 'nasha-mukt-bharat-abhiyaan', title: 'Nasha Mukt Bharat Abhiyaan' },
    { slug: 'nasha-mukti-sankalp-diwas', title: 'Nasha Mukti Sankalp Diwas' },
    { slug: 'integrated-rehabilitation-centre-for-addicts', title: 'Integrated Rehabilitation Centre for Addicts' },
    { slug: 'outreach-drop-in-centre', title: 'Outreach Drop-In Centre' },
    { slug: 'community-peer-led-intervention', title: 'Community Peer Led Intervention' },
    { slug: 'family-therapy', title: 'Family Therapy' },
    { slug: 'activities', title: 'Activities' },
  ],
};

export function findSubAlbum(albumSlug: string, subSlug: string): Album | undefined {
  return SUB_ALBUMS[albumSlug]?.find(a => a.slug === subSlug);
}

export function isKnownAlbum(slug: string): boolean {
  return Object.hasOwn(ALBUM_TITLES, slug) || /^\d{4}$/.test(slug);
}

export const ALBUM_TITLES: Record<string, string> = {
  'ministry-of-social-justice-and-empowerment': 'Ministry of Social Justice and Empowerment',
  'synopsis': 'Synopsis',
  'training-programmes': 'Training Programmes',
  'video-clips': 'Video Clips',
  'concern-premises': 'Concern Premises',
  'awareness-programmes': 'Awareness Programmes',
  'award-recognitions': 'Awards & Recognitions',
  'sanctuary': 'Sanctuary',
  'staff-activities': 'Staff Activities',
};

export function slugToTitle(slug: string): string {
  return ALBUM_TITLES[slug] ?? slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

export const PROGRAMME_ALBUMS: Album[] = [
  { slug: 'ministry-of-social-justice-and-empowerment', title: 'Ministry of Social Justice and Empowerment' },
  { slug: 'synopsis', title: 'Synopsis' },
  { slug: 'training-programmes', title: 'Training Programmes' },
  { slug: 'concern-premises', title: 'Concern Premises' },
  { slug: 'awareness-programmes', title: 'Awareness Programmes' },
  { slug: 'award-recognitions', title: 'Awards & Recognitions' },
  { slug: 'staff-activities', title: 'Staff Activities' },
];

export const SPECIAL_ALBUMS: Album[] = [
  { slug: 'video-clips', title: 'Video Clips' },
  { slug: 'sanctuary', title: 'Sanctuary' },
];

// Descending order — newest first
export const YEAR_ALBUMS: Album[] = [
  '2026', '2025', '2024', '2023', '2022', '2021', '2020',
  '2019', '2018', '2017', '2016', '2014', '2013', '2012', '2011', '2009',
].map(y => ({ slug: y, title: y }));

export const ALL_ALBUM_SLUGS: string[] = [
  ...PROGRAMME_ALBUMS.map(a => a.slug),
  ...SPECIAL_ALBUMS.map(a => a.slug),
  ...YEAR_ALBUMS.map(a => a.slug),
];
