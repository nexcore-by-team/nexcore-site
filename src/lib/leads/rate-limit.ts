import { createHmac, randomBytes } from 'node:crypto';

const WINDOW_MS = 10 * 60 * 1000;
const GLOBAL_LIMIT = 30;
const CONTACT_LIMIT = 3;

/** Per-process, bounded defense in depth. Never stores raw contacts or IPs. */
export function createLeadRateLimiter(now: () => number = Date.now) {
  const secret = randomBytes(32);
  const recent: number[] = [];
  const contacts = new Map<string, number[]>();

  return {
    allow(contact: string): boolean {
      const time = now();
      const cutoff = time - WINDOW_MS;
      while (recent.length && recent[0] <= cutoff) recent.shift();
      for (const [key, timestamps] of contacts) {
        const kept = timestamps.filter((timestamp) => timestamp > cutoff);
        if (kept.length) contacts.set(key, kept);
        else contacts.delete(key);
      }
      if (recent.length >= GLOBAL_LIMIT) return false;
      const key = createHmac('sha256', secret)
        .update(
          contact.startsWith('@')
            ? contact.toLowerCase()
            : contact.replace(/\D/g, ''),
        )
        .digest('hex');
      const timestamps = contacts.get(key) ?? [];
      if (timestamps.length >= CONTACT_LIMIT) return false;
      recent.push(time);
      contacts.set(key, [...timestamps, time]);
      return true;
    },
  };
}

export const leadRateLimiter = createLeadRateLimiter();
