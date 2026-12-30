import Link from 'next/link';
import { ArrowUpRight, Mail, Send } from 'lucide-react';

import { InstagramIcon } from '@/components/shared/icons/InstagramIcon';
import { siteConfig } from '@/config/site';
import { LogoLink } from './LogoLink';
import { NavLink } from './NavLink';

const contactLinkClass =
  'group text-foreground hover:text-primary focus-visible:ring-ring inline-flex min-h-10 items-center gap-2 rounded-sm text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none motion-reduce:transition-none';

export function Footer() {
  const { legal, links, navItems } = siteConfig;

  return (
    <footer className="bg-[#101316] pt-12 pb-7 lg:pt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-12">
          <div className="min-w-0 sm:col-span-2 lg:col-span-1">
            <LogoLink />
            <p className="text-foreground mt-4 max-w-xs text-xl leading-snug font-medium tracking-tight">
              Дизайн, разработка и SEO для бизнеса.
            </p>
            <p className="text-muted-foreground mt-4 text-sm">
              Минск, Беларусь · Работаем удалённо
            </p>
          </div>

          <nav aria-label="Навигация в подвале">
            <p className="text-muted-foreground mb-3 font-mono text-xs tracking-[0.12em]">
              НАВИГАЦИЯ
            </p>
            <ul className="grid grid-cols-2 gap-x-2 sm:grid-cols-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <NavLink
                    href={item.href}
                    label={item.label}
                    className="text-foreground inline-flex min-h-9 items-center"
                  />
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0">
            <p className="text-muted-foreground mb-3 font-mono text-xs tracking-[0.12em]">
              СВЯЗЬ
            </p>
            <ul className="space-y-1">
              <li>
                <Link
                  href={links.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={contactLinkClass}
                >
                  <Send
                    aria-hidden="true"
                    className="text-primary h-4 w-4 shrink-0"
                  />
                  {links.telegramShort}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="text-muted-foreground h-3.5 w-3.5"
                  />
                </Link>
              </li>
              <li>
                <Link
                  href={links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={contactLinkClass}
                >
                  <InstagramIcon className="text-primary h-4 w-4 shrink-0" />
                  {links.instagramShort}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="text-muted-foreground h-3.5 w-3.5"
                  />
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${links.email}`}
                  className={`${contactLinkClass} break-all`}
                >
                  <Mail
                    aria-hidden="true"
                    className="text-primary h-4 w-4 shrink-0"
                  />
                  {links.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-border text-muted-foreground mt-10 grid gap-5 border-t pt-6 text-xs leading-relaxed lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="space-y-1.5">
            <p>
              © {new Date().getFullYear()} {siteConfig.name} ·{' '}
              {siteConfig.domain}
            </p>
            <p>
              Исполнитель: {legal.owner}, {legal.status}. УНП: {legal.unp}.
            </p>
          </div>
          <Link
            href={legal.privacyHref}
            className="hover:text-primary focus-visible:ring-ring inline-flex min-h-9 items-center rounded-sm underline underline-offset-4 transition-colors focus-visible:ring-2 focus-visible:outline-none motion-reduce:transition-none"
          >
            {legal.privacyLabel}
          </Link>
        </div>
      </div>
    </footer>
  );
}
