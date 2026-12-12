import Link from 'next/link';
import {
  BroomIcon,
  BuildingsIcon,
  CalendarStarIcon,
  FirstAidIcon,
  HandHeartIcon,
  HandsClappingIcon,
  MegaphoneIcon,
  SparkleIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react/ssr';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import type { Album } from '@/lib/albums';

const iconMap: Record<string, React.ElementType> = {
  'international-day-against-drug-abuse': CalendarStarIcon,
  'swachh-bharat-and-viksit-bharat': BroomIcon,
  'nasha-mukt-bharat-abhiyaan': MegaphoneIcon,
  'nasha-mukti-sankalp-diwas': HandsClappingIcon,
  'integrated-rehabilitation-centre-for-addicts': BuildingsIcon,
  'outreach-drop-in-centre': FirstAidIcon,
  'community-peer-led-intervention': UsersThreeIcon,
  'family-therapy': HandHeartIcon,
  'activities': SparkleIcon,
};

export default function SubAlbumGrid({ albumSlug, subAlbums }: { albumSlug: string; subAlbums: Album[] }) {
  return (
    <div className="mx-auto mb-12 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
      {subAlbums.map((subAlbum) => {
        const Icon = iconMap[subAlbum.slug] ?? SparkleIcon;
        return (
          <Link key={subAlbum.slug} href={`/gallery/${albumSlug}/${subAlbum.slug}`} className="group">
            <Card className="flex h-full transform flex-col items-center justify-center text-center transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl">
              <CardHeader>
                <Icon className="mx-auto h-10 w-10 text-primary transition-colors duration-300 group-hover:text-accent md:h-12 md:w-12" />
              </CardHeader>
              <CardContent>
                <p className="font-semibold text-sm md:text-base">{subAlbum.title}</p>
              </CardContent>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
