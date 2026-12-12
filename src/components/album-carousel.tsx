'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import { Skeleton } from '@/components/ui/skeleton';
import type { MediaItem } from '@/lib/gallery';

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; media: MediaItem[] };

export default function AlbumCarousel({
  endpoint,
  hideWhenEmpty = false,
}: {
  endpoint: string;
  hideWhenEmpty?: boolean;
}) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(1);
  const [state, setState] = useState<State>({ status: 'loading' });

  const load = useCallback(async (signal?: AbortSignal) => {
    setState({ status: 'loading' });
    try {
      const res = await fetch(endpoint, { signal });
      // 404 means the Drive folder does not exist yet: show it as empty.
      if (res.status === 404) return setState({ status: 'ready', media: [] });
      if (!res.ok) return setState({ status: 'error' });
      setState({ status: 'ready', media: await res.json() });
    } catch (err) {
      if ((err as Error).name !== 'AbortError') setState({ status: 'error' });
    }
  }, [endpoint]);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap() + 1);
    onSelect();
    api.on('select', onSelect);
    api.on('reInit', onSelect);
    return () => {
      api.off('select', onSelect);
      api.off('reInit', onSelect);
    };
  }, [api]);

  const media = state.status === 'ready' ? state.media : [];
  const count = media.length;

  if (hideWhenEmpty && state.status === 'ready' && count === 0) return null;

  // Only videos next to the visible slide fetch metadata, so that a large album
  // does not request every video at once.
  const isNearby = (index: number) => {
    const distance = Math.abs(index - (current - 1));
    return Math.min(distance, count - distance) <= 1;
  };

  const renderSlides = () => {
    if (state.status === 'loading') {
      return (
        <CarouselItem>
          <Card className="overflow-hidden rounded-xl shadow-lg">
            <CardContent className="relative flex aspect-video items-center justify-center p-0">
              <Skeleton className="h-full w-full" />
            </CardContent>
          </Card>
        </CarouselItem>
      );
    }

    if (count === 0) {
      return (
        <CarouselItem>
          <Card>
            <CardContent className="flex aspect-video flex-col items-center justify-center gap-4 p-6 text-center">
              {state.status === 'error' ? (
                <>
                  <p>Could not load this album. Please try again.</p>
                  <Button onClick={() => load()}>Try again</Button>
                </>
              ) : (
                <p>No images or videos found in this album.</p>
              )}
            </CardContent>
          </Card>
        </CarouselItem>
      );
    }

    return media.map((item, index) => (
      <CarouselItem key={item.id}>
        <Card className="overflow-hidden rounded-xl shadow-lg">
          <CardContent className="relative flex aspect-video items-center justify-center p-0">
            {item.isVideo ? (
              <video
                controls
                className="h-full w-full object-contain"
                preload={isNearby(index) ? 'metadata' : 'none'}
              >
                <source src={item.url} type={item.mimeType} />
                <track kind="captions" label="Captions unavailable" />
              </video>
            ) : (
              <Image
                src={item.url}
                alt={item.name}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 896px"
              />
            )}
          </CardContent>
        </Card>
      </CarouselItem>
    ));
  };

  return (
    <>
      <div className="flex justify-center">
        <Carousel
          setApi={setApi}
          opts={{ align: 'start', loop: count > 1 }}
          className="w-full max-w-sm sm:max-w-2xl md:max-w-4xl"
        >
          <CarouselContent>{renderSlides()}</CarouselContent>
          {count > 1 && (
            <>
              <CarouselPrevious className="hidden md:inline-flex" />
              <CarouselNext className="hidden md:inline-flex" />
            </>
          )}
        </Carousel>
      </div>
      {count > 0 && (
        <div className="py-4 text-center text-sm text-muted-foreground">
          Slide {current} of {count}
        </div>
      )}
      {count > 1 && (
        <p className="mt-1 text-center text-xs text-muted-foreground md:hidden">
          Swipe left or right to navigate
        </p>
      )}
    </>
  );
}
