import Link from 'next/link';
import { Send } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { NavLink } from './NavLink';
import { MobileNav } from './MobileNav';
import { ScrollToSectionButton } from './ScrollToSectionButton';
import { InstagramIcon } from '@/components/shared/icons/InstagramIcon';
import { LogoLink } from './LogoLink';

export function Header() {
  return (
    <header className="border-border bg-background sticky top-0 z-50 border-b">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <LogoLink priority />

        <nav
          aria-label="Основная навигация"
          className="hidden flex-1 items-center justify-center gap-3 lg:flex xl:gap-6"
        >
          {siteConfig.navItems.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              label={item.label}
              className="inline-flex min-h-11 items-center whitespace-nowrap"
            />
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={siteConfig.links.telegram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={siteConfig.links.telegramLabel}
            className="border-border bg-card/60 text-foreground hover:border-primary/60 hover:bg-primary/10 focus-visible:ring-ring hover:text-primary inline-flex h-11 w-11 items-center justify-center rounded-lg border transition-colors focus-visible:ring-2 focus-visible:outline-none"
          >
            <Send aria-hidden="true" className="h-4 w-4" />
          </Link>

          <Link
            href={siteConfig.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={siteConfig.links.instagramLabel}
            className="border-border bg-card/60 text-foreground hover:border-primary/60 hover:bg-primary/10 focus-visible:ring-ring hover:text-primary hidden h-11 w-11 items-center justify-center rounded-lg border transition-colors focus-visible:ring-2 focus-visible:outline-none min-[380px]:inline-flex"
          >
            <InstagramIcon className="h-4 w-4" />
          </Link>

          <div className="hidden sm:block">
            <ScrollToSectionButton
              label={siteConfig.cta.label}
              targetId={siteConfig.cta.targetId}
              variant="default"
              size="default"
              className="h-11 w-auto px-4 text-sm"
            />
          </div>

          <MobileNav />
        </div>
      </div>
    </header>
  );
}
