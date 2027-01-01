"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ScrollButtonVariant = "default" | "outline";
type ScrollButtonSize = "default" | "sm" | "lg";

interface ScrollToSectionButtonProps {
  id?: string;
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
  id,
  label,
  targetId,
  block = "start",
  showIcon = false,
  variant = "outline",
  size = "lg",
  className,
  onClick,
}: ScrollToSectionButtonProps) {
  const router = useRouter();

  const handleClick = (): void => {
    const target = document.getElementById(targetId);
    if (!target) {
      if (window.location.pathname !== "/") {
        onClick?.();
        router.push(`/#${targetId}`);
      }
      return;
    }
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block });
    window.history.replaceState(null, "", `#${targetId}`);
    onClick?.();
  };

  return (
    <Button
      id={id}
      type="button"
      size={size}
      variant={variant}
      onClick={handleClick}
      className={cn(
        "cursor-pointer transition-colors duration-200",
        variant === "default"
          ? "bg-primary font-bold text-primary-foreground hover:bg-accent"
          : "border-border bg-card/60 text-foreground hover:border-primary hover:bg-primary/20 hover:text-white dark:border-border dark:bg-card/60 dark:hover:border-primary dark:hover:bg-primary/20 dark:hover:text-white",
        className ?? "w-full sm:w-auto"
      )}
    >
      {label}
      {showIcon && <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />}
    </Button>
  );
}