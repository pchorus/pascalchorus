/**
 * Zählt Klicks auf E-Mail- und Telefon-Links als Plausible-Ereignisse „E-Mail Klick“ und „Telefon Klick“.
 * Plausible wertet mailto:/tel: nicht als externe Links, daher dieser eigene Listener.
 * In Plausible müssen dazu gleichnamige Ziele (Custom event) angelegt sein.
 */
type Plausible = (event: string, options?: { props?: Record<string, string> }) => void;

export function contactClickEvent(href: string): string | undefined {
  if (href.startsWith('mailto:')) return 'E-Mail Klick';
  if (href.startsWith('tel:')) return 'Telefon Klick';
  return undefined;
}

export default defineNuxtPlugin(() => {
  if (!useRuntimeConfig().public.analytics) return;

  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest?.('a[href]');
    const name = link && contactClickEvent(link.getAttribute('href') ?? '');
    if (!name) return;
    const plausible = (window as unknown as { plausible?: Plausible }).plausible;
    plausible?.(name, { props: { seite: window.location.pathname } });
  });
});
