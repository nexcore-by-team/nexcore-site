"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

interface NavLinkProps {
  href: string;
  label: string;
  className?: string;
  onClick?: () => void;
}

export function NavLink({ href, label, className, onClick }: NavLinkProps) {
  const pathname = usePathname();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>): void => {
    if (!href.startsWith("/#") || pathname !== "/") {
      onClick?.();
      return;
    }

    event.preventDefault();
    const id = href.slice(2);
    const block: ScrollLogicalPosition = id === "contact" ? "center" : "start";

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block,
    });
    window.history.replaceState(null, "", `#${id}`);
    onClick?.();
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={cn(
        "text-sm text-muted-foreground transition-colors hover:text-foreground",
        className
      )}
    >
      {label}
    </Link>
  );
}