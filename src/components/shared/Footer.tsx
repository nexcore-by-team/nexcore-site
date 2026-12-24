import Image from 'next/image';
import Link from 'next/link';
import { Mail, Send } from 'lucide-react';

import { InstagramIcon } from '@/components/shared/icons/InstagramIcon';
import { siteConfig } from '@/config/site';

export function Footer() {
  const { legal, links } = siteConfig;

  return (
    <footer className="bg-background py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/logo.png"
                alt={siteConfig.name}
                width={36}
                height={36}
                className="h-9 w-9 rounded-xl object-cover"
              />
              <span className="text-foreground text-lg font-extrabold tracking-tight">
                {siteConfig.name}
              </span>
            </Link>
            <p className="text-muted-foreground mt-4 max-w-sm text-sm leading-relaxed">
              {siteConfig.description}. Работаем официально по договору и НПД.
            </p>
          </div>

          <div className="flex flex-col gap-4 md:items-end">
            <div className="flex items-center gap-2">
              <Link
                href={links.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={links.telegramLabel}
                className="border-border bg-card/60 text-foreground hover:border-brand/60 hover:bg-brand-soft hover:text-brand-hover inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors"
              >
                <Send className="h-4 w-4" />
              </Link>
              <Link
                href={links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={links.instagramLabel}
                className="border-border bg-card/60 text-foreground hover:border-brand/60 hover:bg-brand-soft hover:text-brand-hover inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors"
              >
                <InstagramIcon className="h-4 w-4" />
              </Link>
              <Link
                href={`mailto:${links.email}`}
                aria-label="Написать на почту"
                className="border-border bg-card/60 text-foreground hover:border-brand/60 hover:bg-brand-soft hover:text-brand-hover inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors"
              >
                <Mail className="h-4 w-4" />
              </Link>
            </div>
            <Link
              href={`mailto:${links.email}`}
              className="text-muted-foreground hover:text-foreground text-sm transition-colors"
            >
              {links.email}
            </Link>
          </div>
        </div>

        <div className="border-border text-muted-foreground mt-10 border-t pt-6 text-xs leading-relaxed">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} ({siteConfig.domain}
            ) • Авторская веб-разработка • Минск, Беларусь.
          </p>
          <p className="mt-1">
            Исполнитель: {legal.owner}, {legal.status}. УНП: {legal.unp}.
          </p>
          <p className="mt-2">
            <Link
              href={legal.privacyHref}
              className="hover:text-foreground underline-offset-4 transition-colors hover:underline"
            >
              {legal.privacyLabel}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
