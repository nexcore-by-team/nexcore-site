"use client";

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

export function LeadForm() {
  const { form } = heroContent;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: "",
      contact: "",
      service: "landing",
    },
  });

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
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3" noValidate>
      <div className="space-y-1">
        <Label htmlFor="lead-name" className="text-sm text-foreground/90">
          {form.nameLabel}
        </Label>
        <Input
          id="lead-name"
          placeholder={form.namePlaceholder}
          autoComplete="name"
          {...register("name")}
          className="h-10 border-border bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-ring"
        />
        <p className="mt-0.5 min-h-4 text-[11px] leading-4 text-destructive">
          {errors.name?.message ?? ""}
        </p>
      </div>

      <div className="space-y-1">
        <Label htmlFor="lead-contact" className="text-sm text-foreground/90">
          {form.contactLabel}
        </Label>
        <Input
          id="lead-contact"
          placeholder={form.contactPlaceholder}
          autoComplete="tel"
          {...register("contact")}
          className="h-10 border-border bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-ring"
        />
        <p className="mt-0.5 min-h-4 text-[11px] leading-4 text-destructive">
          {errors.contact?.message ?? ""}
        </p>
      </div>

      <div className="space-y-1.5">
        <span className="text-sm font-medium text-foreground/90">
          {form.serviceLabel}
        </span>
        <div className="grid grid-cols-1 gap-1.5 min-[380px]:grid-cols-2">
          {form.serviceOptions.map((option) => (
            <label key={option.value} className="cursor-pointer">
              <input
                type="radio"
                value={option.value}
                {...register("service")}
                className="peer sr-only"
              />
              <span className="block rounded-md border border-border bg-background px-2.5 py-2 text-left text-xs leading-snug text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground peer-checked:border-primary peer-checked:bg-primary/10 peer-checked:text-foreground">
                {option.label}
              </span>
            </label>
          ))}
        </div>
        <p className="mt-0.5 min-h-4 text-[11px] leading-4 text-destructive">
          {errors.service?.message ?? ""}
        </p>
      </div>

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

      <p className="text-center text-[11px] text-muted-foreground">
        {form.footnote}
      </p>
    </form>
  );
}