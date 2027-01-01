"use client";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { LeadFormValues } from "@/schemas/lead.schema";

interface ScrollToContactButtonProps {
  label: string;
  highlighted?: boolean;
  service?: LeadFormValues["service"];
}

export function ScrollToContactButton({
  label,
  highlighted = false,
  service,
}: ScrollToContactButtonProps) {
  const handleClick = (): void => {
    if (service) {
      window.dispatchEvent(
        new CustomEvent("nexcore:select-service", { detail: service })
      );
    }

    const contact = document.getElementById("contact");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    contact?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    window.history.replaceState(null, "", "#contact");
  };

  return (
    <Button
      type="button"
      onClick={handleClick}
      variant={highlighted ? "default" : "outline"}
      className={cn(
        "h-12 w-full cursor-pointer text-sm font-semibold transition-colors duration-200",
        highlighted
          ? "bg-primary text-primary-foreground hover:bg-accent"
          : "border-primary/40 bg-transparent text-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground dark:border-primary/40 dark:bg-transparent dark:hover:border-primary dark:hover:bg-primary dark:hover:text-primary-foreground"
      )}
    >
      {label}
      <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
    </Button>
  );
}
