import Link from 'next/link';
import {
  ConfettiIcon,
  DoorOpenIcon,
  FlagBannerIcon,
  HandHeartIcon,
  HandPalmIcon,
  HospitalIcon,
  PlantIcon,
  ProhibitIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react/ssr';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import type { Album } from '@/lib/albums';

const iconMap: Record<string, React.ElementType> = {
  'international-day-against-drug-abuse': ProhibitIcon,
  'swachh-bharat-and-viksit-bharat': PlantIcon,
  'nasha-mukt-bharat-abhiyaan': FlagBannerIcon,
  'nasha-mukti-sankalp-diwas': HandPalmIcon,
  'integrated-rehabilitation-centre-for-addicts': HospitalIcon,
  'outreach-drop-in-centre': DoorOpenIcon,
  'community-peer-led-intervention': UsersThreeIcon,
  'family-therapy': HandHeartIcon,
  'activities': ConfettiIcon,
};

export default function SubAlbumGrid({ albumSlug, subAlbums }: { albumSlug: string; subAlbums: Album[] }) {
  return (
    <div className="mx-auto mb-12 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
      {subAlbums.map((subAlbum) => {
        const Icon = iconMap[subAlbum.slug] ?? ConfettiIcon;
        return (
          <Link key={subAlbum.slug} href={`/gallery/${albumSlug}/${subAlbum.slug}`} className="group">
            <Card className="flex h-full transform flex-col items-center justify-center text-center transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl">
              <CardHeader>
                <Icon weight="duotone" className="mx-auto h-14 w-14 rounded-2xl bg-primary/10 p-3 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground md:h-16 md:w-16 md:p-3.5" />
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
