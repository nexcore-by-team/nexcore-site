import Link from 'next/link';
import { Send } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { NavLink } from './NavLink';
import { MobileNav } from './MobileNav';
import { ScrollToSectionButton } from './ScrollToSectionButton';
import { InstagramIcon } from '@/components/shared/icons/InstagramIcon';
import { LogoLink } from './LogoLink';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  return (
    <header className="border-border/80 bg-background/80 sticky top-0 z-50 border-b backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <LogoLink />

        <nav
          aria-label="Основная навигация"
          className="hidden flex-1 items-center justify-center gap-5 lg:flex xl:gap-7"
        >
          {siteConfig.navItems.map((item) => (
            <NavLink key={item.href} href={item.href} label={item.label} />
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <Link
            href={siteConfig.links.telegram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={siteConfig.links.telegramLabel}
            className="border-border bg-card/60 text-foreground hover:border-brand/60 hover:bg-brand-soft hover:text-brand-hover inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors"
          >
            <Send className="h-4 w-4" />
          </Link>

          <Link
            href={siteConfig.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={siteConfig.links.instagramLabel}
            className="border-border bg-card/60 text-foreground hover:border-brand/60 hover:bg-brand-soft hover:text-brand-hover hidden h-10 w-10 items-center justify-center rounded-lg border transition-colors min-[380px]:inline-flex"
          >
            <InstagramIcon className="h-4 w-4" />
          </Link>

          <ThemeToggle />

          <div className="hidden sm:block">
            <ScrollToSectionButton
              label={siteConfig.cta.label}
              targetId={siteConfig.cta.targetId}
              block="center"
              variant="default"
              size="default"
              className="h-10 w-auto px-4 text-sm"
            />
          </div>

          <MobileNav />
        </div>
      </div>
    </header>
  );
}
