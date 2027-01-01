'use server';

import { randomBytes } from 'node:crypto';
import { isLeadIntakeEnabled } from '@/config/lead-intake';
import { leadRateLimiter } from '@/lib/leads/rate-limit';
import { leadSchema, type LeadFormValues } from '@/schemas/lead.schema';

export type LeadActionState = {
  success: boolean;
  message: string;
  leadId?: string;
  fieldErrors?: Record<string, string[]>;
};

const SERVICE_LABELS: Record<LeadFormValues['service'], string> = {
  landing: 'Лендинг под ключ',
  multipage: 'Многостраничный сайт',
  redesign: 'Интеграции / Доработка',
  other: 'Консультация / другая задача',
};

const deliveryFailure: LeadActionState = {
  success: false,
  message: 'Не удалось отправить заявку. Напишите в Telegram напрямую.',
};

export async function submitLeadAction(
  values: LeadFormValues,
): Promise<LeadActionState> {
  // An old client bundle or direct action invocation cannot bypass the gate.
  if (!isLeadIntakeEnabled()) {
    return {
      success: false,
      message: 'Форма сейчас недоступна. Свяжитесь напрямую.',
    };
  }

  const parsed = leadSchema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? 'form');
      fieldErrors[key] = [...(fieldErrors[key] ?? []), issue.message];
    }
    return {
      success: false,
      message: 'Проверьте правильность заполнения полей',
      fieldErrors,
    };
  }

  const { name, contact, service, comment } = parsed.data;
  const leadId = `NX-${randomBytes(5).toString('hex').toUpperCase()}`;

  // Development is always isolated; even configured bot credentials are ignored.
  if (process.env.NODE_ENV !== 'production') {
    console.info('[NEXCORE LEAD - TEST MODE]', { leadId });
    return {
      success: true,
      message: 'Тестовая заявка принята локально.',
      leadId,
    };
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error('[NEXCORE LEAD] Delivery is not configured', { leadId });
    return deliveryFailure;
  }
  if (!leadRateLimiter.allow(contact)) {
    return {
      success: false,
      message:
        'Слишком много попыток. Попробуйте позже или свяжитесь напрямую.',
    };
  }

  const text = [
    '🚀 Новая заявка с сайта NEXCORE',
    '',
    `🆔 Номер: ${leadId}`,
    `👤 Имя: ${name}`,
    `📱 Контакт: ${contact}`,
    `🛠 Задача: ${SERVICE_LABELS[service]}`,
    ...(comment ? [`💬 Детали: ${comment}`] : []),
  ].join('\n');

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text }),
        redirect: 'error',
        cache: 'no-store',
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!response.ok) {
      console.error('[NEXCORE LEAD] Delivery rejected', {
        leadId,
        status: response.status,
      });
      return deliveryFailure;
    }
    const result: unknown = await response.json();
    if (
      !result ||
      typeof result !== 'object' ||
      !('ok' in result) ||
      result.ok !== true
    ) {
      console.error('[NEXCORE LEAD] Delivery not confirmed', { leadId });
      return deliveryFailure;
    }
    return { success: true, message: 'Заявка отправлена.', leadId };
  } catch {
    // Do not log credentials, payloads or upstream error bodies.
    console.error('[NEXCORE LEAD] Delivery unavailable', { leadId });
    return {
      success: false,
      message: 'Не удалось подтвердить отправку. Свяжитесь напрямую.',
    };
  }
}
