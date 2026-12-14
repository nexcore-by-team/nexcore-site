"use client";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ScrollToSectionButtonProps {
  label: string;
  targetId: string;
  showIcon?: boolean;
}

export function ScrollToSectionButton({
  label,
  targetId,
  showIcon = false,
}: ScrollToSectionButtonProps) {
const handleClick = (): void => {
  const target = document.getElementById(targetId);
  target?.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", `#${targetId}`);
};
  return (
    <Button
      type="button"
      size="lg"
      variant="outline"
      onClick={handleClick}
      className="w-full cursor-pointer border-border bg-card/60 text-foreground hover:border-primary/60 hover:bg-card sm:w-auto"
    >
      {label}
      {showIcon && <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />}
    </Button>
  );
}