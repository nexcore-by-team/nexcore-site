import Image from "next/image";
import Link from "next/link";
import { Send } from "lucide-react";

import { siteConfig } from "@/config/site";
import { NavLink } from "./NavLink";
import { MobileNav } from "./MobileNav";
import { ScrollToSectionButton } from "./ScrollToSectionButton";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          aria-label="NEXCORE — на главную"
          className="flex shrink-0 items-center gap-2.5"
        >
          <Image
            src="/logo.png"
            alt="NEXCORE"
            width={36}
            height={36}
            priority
            className="h-9 w-9 rounded-xl object-cover"
          />
          <span className="text-lg font-extrabold tracking-tight text-foreground">
            {siteConfig.name}
          </span>
        </Link>

        <nav
          aria-label="Основная навигация"
          className="hidden flex-1 items-center justify-center gap-7 lg:flex"
        >
          {siteConfig.navItems.map((item) => (
            <NavLink key={item.href} href={item.href} label={item.label} />
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href={siteConfig.links.telegram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={siteConfig.links.telegramLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card/60 text-foreground transition-colors hover:border-primary/60 hover:bg-primary/10 hover:text-white"
          >
            <Send className="h-4 w-4" />
          </Link>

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