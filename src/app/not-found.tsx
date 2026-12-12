import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The requested page could not be found.',
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 py-16 text-center">
      <Image src="/images/concern-logo.png" alt="CONCERN" width={400} height={100} className="h-auto w-72" priority />
      <h1 className="mt-10 text-3xl font-bold text-primary">This page does not exist</h1>
      <p className="mt-3 text-muted-foreground">The link may be outdated, or the page may have moved.</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button asChild>
          <Link href="/">Back to Home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/contact-us">Contact Us</Link>
        </Button>
      </div>
    </main>
  );
}
