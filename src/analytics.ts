// Analytics adapter. Does nothing unless VITE_POSTHOG_KEY is set AND the visitor consented.
// Without it the site sets no cookies and sends nothing anywhere.
type Props = Record<string, string | number | boolean>;
const KEY = import.meta.env.VITE_POSTHOG_KEY as string | undefined;
const queue: [string, Props][] = [];

export const analyticsEnabled = (): boolean => Boolean(KEY) && localStorage.getItem('arcade:consent') === 'yes';

export function track(event: string, props: Props = {}): void {
  if (!analyticsEnabled()) return;
  const ph = (window as unknown as { posthog?: { capture: (e: string, p: Props) => void } }).posthog;
  if (ph) ph.capture(event, props);
  else queue.push([event, props]);
}
