export function scrollToContact(): void {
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
