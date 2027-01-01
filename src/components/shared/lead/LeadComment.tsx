import { MessageSquarePlus, X } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { heroContent } from '@/config/hero';
import { cn } from '@/lib/utils';
import type { LeadFieldProps } from './LeadIdentityFields';

type LeadCommentProps = Pick<LeadFieldProps, 'register' | 'errors'> & {
  showComment: boolean;
  onOpen: () => void;
  onClose: () => void;
};

export function LeadComment({
  register,
  errors,
  showComment,
  onOpen,
  onClose,
}: LeadCommentProps) {
  const { form } = heroContent;
  return (
    <>
      {!showComment ? (
        <button
          type="button"
          onClick={onOpen}
          className="text-muted-foreground hover:text-primary inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-sm transition-colors"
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
              <button
                type="button"
                onClick={onClose}
                aria-label={form.comment.closeAriaLabel}
                className="text-muted-foreground hover:text-foreground inline-flex size-8 shrink-0 cursor-pointer items-center justify-center transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <textarea
            id="lead-comment"
            rows={2}
            placeholder={form.comment.placeholder}
            aria-invalid={Boolean(errors.comment)}
            aria-describedby={errors.comment ? 'lead-comment-error' : undefined}
            {...register('comment')}
            className={cn(
              'bg-background! text-foreground placeholder:text-muted-foreground w-full resize-none rounded-md border px-3 py-2 text-base focus-visible:ring-2 focus-visible:outline-none',
              errors.comment
                ? 'border-destructive! focus-visible:ring-destructive/40'
                : 'border-muted-foreground/80! focus-visible:ring-ring',
            )}
          />
        </div>
      )}
    </>
  );
}
