"use client";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ScrollButtonVariant = "default" | "outline";
type ScrollButtonSize = "default" | "sm" | "lg";

interface ScrollToSectionButtonProps {
  label: string;
  targetId: string;
  block?: ScrollLogicalPosition;
  showIcon?: boolean;
  variant?: ScrollButtonVariant;
  size?: ScrollButtonSize;
  className?: string;
  onClick?: () => void;
}

export function ScrollToSectionButton({
  label,
  targetId,
  block = "start",
  showIcon = false,
  variant = "outline",
  size = "lg",
  className,
  onClick,
}: ScrollToSectionButtonProps) {
  const handleClick = (): void => {
    const target = document.getElementById(targetId);
    target?.scrollIntoView({ behavior: "smooth", block });
    window.history.replaceState(null, "", `#${targetId}`);
    onClick?.();
  };

  return (
    <Button
      type="button"
      size={size}
      variant={variant}
      onClick={handleClick}
      className={cn(
        "cursor-pointer transition-colors duration-200",
        variant === "default"
          ? "bg-primary font-bold text-primary-foreground hover:bg-cta-hover"
          : "border-border bg-card/60 text-foreground hover:border-brand hover:bg-brand-soft hover:text-brand-hover dark:hover:bg-primary/20",
        className ?? "w-full sm:w-auto"
      )}
    >
      {label}
      {showIcon && <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />}
    </Button>
  );
}