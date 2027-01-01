'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';

import { leadSchema, type LeadFormValues } from '@/schemas/lead.schema';
import { submitLeadAction } from '@/actions/submit-lead';
import { LeadIdentityFields } from './lead/LeadIdentityFields';
import { LeadServiceChoices } from './lead/LeadServiceChoices';
import { LeadComment } from './lead/LeadComment';
import { LeadConsent } from './lead/LeadConsent';
import { LeadSuccess } from './LeadSuccess';
import { LeadSubmit } from './lead/LeadSubmit';
import { scrollToContact } from './lead/scroll-to-contact';
import { useLeadLayout } from './lead/use-lead-layout';
import { LeadHoneypot } from './lead/LeadHoneypot';
import { applyLeadErrors } from './lead/apply-lead-errors';

interface LeadFormProps {
  title: string;
  subtitle: string;
}

export function LeadForm({ title, subtitle }: LeadFormProps) {
  const [showComment, setShowComment] = useState(false);
  const [success, setSuccess] = useState<{
    leadId?: string;
    height?: number;
  } | null>(null);
  const { layoutRef, measureHeight } = useLeadLayout();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setError,
    formState: { errors, isSubmitting, submitCount },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: '',
      contact: '',
      service: 'other',
      comment: '',
      consent: false,
      website: '',
    },
  });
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
        setSuccess({ leadId: result.leadId, height: measureHeight() });
        reset();
        setShowComment(false);
        return;
      }

      applyLeadErrors(result.fieldErrors, setError);
      toast.error(result.message);
    } catch {
      toast.error('Ошибка сети. Попробуйте ещё раз или напишите в Telegram.');
    }
  };
  const handleReset = () => {
    reset();
    setShowComment(false);
    setSuccess(null);

    requestAnimationFrame(() => {
      scrollToContact();
      document.getElementById('lead-name')?.focus({ preventScroll: true });
    });
  };
  if (success) {
    return (
      <div className="grid items-center" style={{ minHeight: success.height }}>
        <LeadSuccess leadId={success.leadId} onReset={handleReset} />
      </div>
    );
  }
  return (
    <div ref={layoutRef}>
      <div className="mb-3">
        <h3 className="text-foreground text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
          {title}
        </h3>
        <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
          {subtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3" noValidate>
        <LeadIdentityFields
          register={register}
          errors={errors}
          submitCount={submitCount}
        />
        <LeadServiceChoices
          register={register}
          errors={errors}
          submitCount={submitCount}
        />
        <LeadComment
          register={register}
          errors={errors}
          showComment={showComment}
          onOpen={() => setShowComment(true)}
          onClose={handleCloseComment}
        />
        <LeadConsent
          register={register}
          errors={errors}
          submitCount={submitCount}
        />

        <LeadHoneypot register={register} />
        <LeadSubmit isSubmitting={isSubmitting} />
      </form>
    </div>
  );
}
