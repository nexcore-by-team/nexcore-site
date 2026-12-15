"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { heroContent } from "@/config/hero";
import { leadSchema, type LeadFormValues } from "@/schemas/lead.schema";
import { submitLeadAction } from "@/actions/submit-lead";
import { cn } from "@/lib/utils";

export function LeadForm() {
  const { form } = heroContent;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: "",
      contact: "",
      service: "landing",
    },
  });

  useEffect(() => {
    const handleSelectService = (event: Event) => {
      const customEvent = event as CustomEvent<LeadFormValues["service"]>;
      if (customEvent.detail) {
        setValue("service", customEvent.detail, { shouldValidate: true });
      }
    };

    window.addEventListener("nexcore:select-service", handleSelectService);
    return () => {
      window.removeEventListener("nexcore:select-service", handleSelectService);
    };
  }, [setValue]);

  const onSubmit = async (values: LeadFormValues) => {
    const result = await submitLeadAction(values);
    if (result.success) {
      toast.success(result.message);
      reset();
    } else {
      toast.error(result.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div className="space-y-1.5">
        <div className="flex items-baseline justify-between gap-2">
          <Label htmlFor="lead-name" className="text-sm text-foreground/90">
            {form.nameLabel}
          </Label>
          {errors.name?.message && (
            <span className="text-[11px] leading-4 text-destructive" role="alert">
              {errors.name.message}
            </span>
          )}
        </div>
        <Input
          id="lead-name"
          placeholder={form.namePlaceholder}
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          {...register("name")}
          className={cn(
            "h-11 bg-background text-foreground placeholder:text-muted-foreground",
            errors.name
              ? "border-destructive focus-visible:ring-destructive/40"
              : "border-border focus-visible:ring-ring"
          )}
        />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-baseline justify-between gap-2">
          <Label htmlFor="lead-contact" className="text-sm text-foreground/90">
            {form.contactLabel}
          </Label>
          {errors.contact?.message && (
            <span className="text-[11px] leading-4 text-destructive" role="alert">
              {errors.contact.message}
            </span>
          )}
        </div>
        <Input
          id="lead-contact"
          placeholder={form.contactPlaceholder}
          autoComplete="tel"
          aria-invalid={Boolean(errors.contact)}
          {...register("contact")}
          className={cn(
            "h-11 bg-background text-foreground placeholder:text-muted-foreground",
            errors.contact
              ? "border-destructive focus-visible:ring-destructive/40"
              : "border-border focus-visible:ring-ring"
          )}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-sm font-medium text-foreground/90">
            {form.serviceLabel}
          </span>
          {errors.service?.message && (
            <span className="text-[11px] leading-4 text-destructive" role="alert">
              {errors.service.message}
            </span>
          )}
        </div>
        <div className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-2">
          {form.serviceOptions.map((option) => (
            <label key={option.value} className="cursor-pointer">
              <input
                type="radio"
                value={option.value}
                {...register("service")}
                className="peer sr-only"
              />
              <span className="block rounded-md border border-border bg-background px-3 py-2.5 text-left text-xs leading-snug text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground peer-checked:border-primary peer-checked:bg-primary/10 peer-checked:text-foreground">
                {option.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="pt-1">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-11 w-full cursor-pointer bg-primary text-base font-bold text-primary-foreground hover:bg-accent disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {form.submittingText}
            </>
          ) : (
            <>
              {form.submitText}
              <ArrowRight className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
      </div>

      <p className="text-center text-[11px] text-muted-foreground">
        {form.footnote}
      </p>
    </form>
  );
}
