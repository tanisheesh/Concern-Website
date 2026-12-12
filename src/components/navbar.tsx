
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ListIcon as Menu } from '@phosphor-icons/react/ssr';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/our-team', label: 'Our Team' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/annual-reports-and-itr', label: 'Annual Reports & ITR' },
  { href: '/assessments', label: 'Assessments' },
  { href: '/therapy', label: 'Therapy' },
  { href: '/training', label: 'Training' },
  { href: '/mosje', label: 'MoSJE', emblem: true },
  { href: 'http://136.185.19.20/', label: 'CCTV', external: true },
  { href: '/sanctuary', label: 'Sanctuary' },
  { href: '/contact-us', label: 'Contact Us', green: true },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur-sm supports-backdrop-filter:bg-background/60 shadow-xs">
      <div className="container flex h-16 max-w-(--breakpoint-2xl) items-center">
        {/* Desktop Navigation */}
        <div className="hidden flex-1 items-center justify-center gap-x-8 lg:flex">
          <div className="flex items-center gap-x-0.5 whitespace-nowrap text-[13px] font-medium xl:gap-x-3 xl:text-sm">
            {navLinks.map((link) => {
              const className = cn(
                "px-3 py-2 rounded-full transition-colors duration-200",
                pathname === link.href
                  ? "bg-secondary text-primary font-semibold"
                  : link.green
                  ? "text-primary-foreground bg-primary hover:bg-primary/90 font-semibold"
                  : "text-muted-foreground hover:bg-secondary/50 hover:text-primary"
              );
              if (link.external) {
                return (
                  <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
                    {link.label}
                  </a>
                );
              }
              return (
                <Link key={link.href} href={link.href} className={cn(className, "inline-flex items-center gap-1.5")}>
                  {link.emblem && (
                    <Image
                      src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg"
                      alt="Emblem of India"
                      width={16}
                      height={24}
                      className="h-4 w-auto"
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="flex items-center lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[80vw] flex flex-col">
                <SheetHeader className="mb-6 text-left border-b pb-4">
                  <SheetTitle>
                    Menu
                  </SheetTitle>
                  <SheetDescription>
                    Navigate through the website sections
                  </SheetDescription>
                </SheetHeader>
                <ScrollArea className="grow">
                  <div className="flex flex-col gap-2 pr-4">
                    {navLinks.map((link) => {
                      const className = cn(
                        "rounded-full px-4 py-3 text-base font-medium",
                        pathname === link.href
                          ? "bg-secondary text-primary"
                          : link.green
                          ? "text-primary-foreground bg-primary hover:bg-primary/90"
                          : "text-muted-foreground hover:bg-secondary/50"
                      );
                      if (link.external) {
                        return (
                          <SheetClose asChild key={link.href}>
                            <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
                              {link.label}
                            </a>
                          </SheetClose>
                        );
                      }
                      return (
                        <SheetClose asChild key={link.href}>
                          <Link href={link.href} className={cn(className, "inline-flex items-center gap-2")}>
                            {link.emblem && (
                              <Image
                                src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg"
                                alt="Emblem of India"
                                width={18}
                                height={27}
                                className="h-5 w-auto"
                              />
                            )}
                            {link.label}
                          </Link>
                        </SheetClose>
                      );
                    })}
                  </div>
                </ScrollArea>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
