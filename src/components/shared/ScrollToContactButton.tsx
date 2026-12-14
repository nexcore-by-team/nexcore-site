"use client";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ScrollToContactButtonProps {
  label: string;
}

export function ScrollToContactButton({ label }: ScrollToContactButtonProps) {
  const handleClick = (): void => {
    const contact = document.getElementById("contact");

    contact?.scrollIntoView({ behavior: "smooth" });
    window.history.replaceState(null, "", "#contact");
  };

  return (
    <Button
      type="button"
      onClick={handleClick}
      className={cn(
        "h-11 w-full bg-primary text-base font-bold text-primary-foreground transition-colors duration-200 cursor-pointer hover:bg-primary/85"
      )}
    >
      {label}
      <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
    </Button>
  );
}
