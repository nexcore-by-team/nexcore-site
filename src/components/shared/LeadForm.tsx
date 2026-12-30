'use client';

import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, Loader2, MessageSquarePlus, X } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { heroContent } from '@/config/hero';
import { leadSchema, type LeadFormValues } from '@/schemas/lead.schema';
import { submitLeadAction } from '@/actions/submit-lead';
import { cn } from '@/lib/utils';
import { ShakeOnError } from './ShakeOnError';
import { LeadSuccess } from './LeadSuccess';

interface LeadFormProps {
  title: string;
  subtitle: string;
}

function scrollToContact(): void {
  if (typeof window === 'undefined') return;

  const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
  if (isDesktop) return;

  const contact = document.getElementById('contact');
  if (!contact) return;

  const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  contact.scrollIntoView({
    behavior: prefersReduced ? 'auto' : 'smooth',
    block: 'start',
  });
}

export function LeadForm({ title, subtitle }: LeadFormProps) {
  const { form } = heroContent;
  const [showComment, setShowComment] = useState(false);
  const [success, setSuccess] = useState<{ leadId?: string } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors, isSubmitting, submitCount },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: '',
      contact: '',
      service: 'landing',
      comment: '',
      consent: false,
    },
  });

  const selectedService = useWatch({
    control,
    name: 'service',
  });

  const isCommentVisible = showComment || selectedService === 'other';

  useEffect(() => {
    const handleSelectService = (event: Event) => {
      const customEvent = event as CustomEvent<LeadFormValues['service']>;
      if (customEvent.detail) {
        setValue('service', customEvent.detail, { shouldValidate: true });
      }
    };

    window.addEventListener('nexcore:select-service', handleSelectService);
    return () => {
      window.removeEventListener('nexcore:select-service', handleSelectService);
    };
  }, [setValue]);

  useEffect(() => {
    if (!success) return;
    scrollToContact();
  }, [success]);

  const handleCloseComment = () => {
    setShowComment(false);
    setValue('comment', '');
  };

  const onSubmit = async (values: LeadFormValues) => {
    try {
      const result = await submitLeadAction(values);

      if (result.success) {
        setSuccess({ leadId: result.leadId });
        reset();
        setShowComment(false);
        return;
      }

      toast.error(result.message);
    } catch (error) {
      console.error('submitLeadAction failed:', error);
      toast.error(
        'Ошибка сети. Попробуйте ещё раз или напишите нам в Telegram.',
      );
    }
  };

  const handleReset = () => {
    reset();
    setShowComment(false);
    setSuccess(null);

    requestAnimationFrame(() => {
      scrollToContact();
    });
  };

  if (success) {
    return <LeadSuccess leadId={success.leadId} onReset={handleReset} />;
  }

  return (
    <>
      <div className="mb-5">
        <h3 className="text-foreground text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h3>
        <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
          {subtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <ShakeOnError
          hasError={Boolean(errors.name)}
          trigger={submitCount}
          className="space-y-1.5"
        >
          <div className="flex items-baseline justify-between gap-2">
            <Label htmlFor="lead-name" className="text-foreground/90 text-sm">
              {form.nameLabel}
            </Label>
            {errors.name?.message && (
              <span
                className="text-destructive text-xs leading-4"
                role="alert"
                id="lead-name-error"
              >
                {errors.name.message}
              </span>
            )}
          </div>
          <Input
            id="lead-name"
            placeholder={form.namePlaceholder}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'lead-name-error' : undefined}
            {...register('name')}
            className={cn(
              'bg-background! text-foreground placeholder:text-muted-foreground h-12',
              errors.name
                ? 'border-destructive! focus-visible:ring-destructive/40'
                : 'border-muted-foreground/80! focus-visible:ring-ring',
            )}
          />
        </ShakeOnError>

        <ShakeOnError
          hasError={Boolean(errors.contact)}
          trigger={submitCount}
          className="space-y-1.5"
        >
          <div className="flex items-baseline justify-between gap-2">
            <Label
              htmlFor="lead-contact"
              className="text-foreground/90 text-sm"
            >
              {form.contactLabel}
            </Label>
            {errors.contact?.message && (
              <span
                className="text-destructive text-xs leading-4"
                role="alert"
                id="lead-contact-error"
              >
                {errors.contact.message}
              </span>
            )}
          </div>
          <Input
            id="lead-contact"
            placeholder={form.contactPlaceholder}
            autoComplete="tel"
            aria-invalid={Boolean(errors.contact)}
            aria-describedby={errors.contact ? 'lead-contact-error' : undefined}
            {...register('contact')}
            className={cn(
              'bg-background! text-foreground placeholder:text-muted-foreground h-12',
              errors.contact
                ? 'border-destructive! focus-visible:ring-destructive/40'
                : 'border-muted-foreground/80! focus-visible:ring-ring',
            )}
          />
        </ShakeOnError>

        <ShakeOnError
          hasError={Boolean(errors.service)}
          trigger={submitCount}
          className="space-y-2"
        >
          <fieldset className="min-w-0 space-y-2">
            <legend className="text-foreground/90 text-sm font-medium">
              {form.serviceLabel}
            </legend>
            {errors.service?.message && (
              <span className="text-destructive text-xs leading-4" role="alert">
                {errors.service.message}
              </span>
            )}
            <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
              {form.serviceOptions.map((option) => (
                <label key={option.value} className="flex cursor-pointer">
                  <input
                    type="radio"
                    value={option.value}
                    {...register('service')}
                    className="peer sr-only"
                  />
                  <span className="border-muted-foreground/80! bg-background text-muted-foreground hover:border-primary/70! hover:text-foreground peer-checked:border-primary! peer-checked:bg-primary/10 peer-checked:text-foreground peer-focus-visible:ring-ring/50 flex h-full min-h-11 w-full items-center rounded-md border px-3 py-2.5 text-left text-sm leading-snug transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2">
                    {option.label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </ShakeOnError>

        {!isCommentVisible ? (
          <button
            type="button"
            onClick={() => setShowComment(true)}
            className="text-muted-foreground hover:text-primary inline-flex min-h-9 cursor-pointer items-center gap-1.5 text-sm transition-colors"
          >
            <MessageSquarePlus className="text-primary/80 h-3.5 w-3.5" />
            <span>{form.comment.toggle}</span>
          </button>
        ) : (
          <div className="animate-in fade-in slide-in-from-top-1 space-y-1.5 duration-200 motion-reduce:animate-none">
            <div className="flex items-center justify-between gap-2">
              <Label
                htmlFor="lead-comment"
                className="text-muted-foreground text-xs"
              >
                {form.comment.label}{' '}
                <span className="text-muted-foreground">
                  {form.comment.optionalLabel}
                </span>
              </Label>
              <div className="flex items-center gap-2">
                {errors.comment?.message && (
                  <span
                    className="text-destructive text-xs leading-4"
                    role="alert"
                    id="lead-comment-error"
                  >
                    {errors.comment.message}
                  </span>
                )}
                {selectedService !== 'other' && (
                  <button
                    type="button"
                    onClick={handleCloseComment}
                    aria-label={form.comment.closeAriaLabel}
                    className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
            <textarea
              id="lead-comment"
              rows={2}
              placeholder={form.comment.placeholder}
              aria-invalid={Boolean(errors.comment)}
              aria-describedby={
                errors.comment ? 'lead-comment-error' : undefined
              }
              {...register('comment')}
              className={cn(
                'bg-background! text-foreground placeholder:text-muted-foreground w-full resize-none rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:outline-none',
                errors.comment
                  ? 'border-destructive! focus-visible:ring-destructive/40'
                  : 'border-muted-foreground/80! focus-visible:ring-ring',
              )}
            />
          </div>
        )}

        <ShakeOnError
          hasError={Boolean(errors.consent)}
          trigger={submitCount}
          className="space-y-1"
        >
          <div className="flex items-start gap-2">
            <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
              <input
                id="lead-consent"
                type="checkbox"
                {...register('consent')}
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={
                  errors.consent ? 'lead-consent-error' : undefined
                }
                className={cn(
                  'peer bg-background checked:border-primary! checked:bg-primary focus-visible:ring-ring/50 h-5 w-5 cursor-pointer appearance-none rounded border transition-colors focus-visible:ring-2 focus-visible:outline-none',
                  errors.consent ? 'border-destructive!' : 'border-muted-foreground/80!',
                )}
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="text-primary-foreground pointer-events-none absolute h-3 w-3 opacity-0 transition-opacity peer-checked:opacity-100"
              >
                <path
                  fill="currentColor"
                  d="M6.2 11.4 3.3 8.5l-.9.9 3.8 3.8 7.4-7.4-.9-.9z"
                />
              </svg>
            </span>
            <div className="text-muted-foreground text-[13px] leading-relaxed">
              <label
                htmlFor="lead-consent"
                className="cursor-pointer select-none"
              >
                {form.consent.label}
              </label>
              <Link
                href={form.consent.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground underline underline-offset-2 transition-colors"
              >
                {form.consent.linkLabel}
              </Link>
            </div>
          </div>
          <p
            id="lead-consent-error"
            role={errors.consent ? 'alert' : undefined}
            className="text-destructive min-h-4 text-xs leading-4"
          >
            {errors.consent?.message ?? ''}
          </p>
        </ShakeOnError>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-primary text-primary-foreground hover:bg-accent h-12 w-full cursor-pointer text-base font-bold disabled:cursor-not-allowed"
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

        <p className="text-muted-foreground text-center text-xs">
          {form.footnote}
        </p>
      </form>
    </>
  );
}
