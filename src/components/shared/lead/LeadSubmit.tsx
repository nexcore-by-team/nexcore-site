import { ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { heroContent } from '@/config/hero';

export function LeadSubmit({ isSubmitting }: { isSubmitting: boolean }) {
  const { form } = heroContent;
  return (
    <>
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
    </>
  );
}
