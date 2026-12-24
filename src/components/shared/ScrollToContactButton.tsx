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
    contact?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.history.replaceState(null, "", "#contact");
  };

  return (
    <Button
      type="button"
      onClick={handleClick}
      variant={highlighted ? "default" : "outline"}
      className={cn(
        "h-11 w-full cursor-pointer text-base font-bold transition-colors duration-200",
        highlighted
          ? "bg-primary text-primary-foreground hover:bg-cta-hover"
          : "border-border bg-background/40 text-foreground hover:border-brand/60 hover:bg-brand-soft hover:text-brand-hover"
      )}
    >
      {label}
      <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
    </Button>
  );
}
