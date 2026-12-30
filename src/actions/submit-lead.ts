'use server';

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
  other: 'Другая задача',
};

function createLeadId(): string {
  const time = Date.now().toString(36).slice(-4).toUpperCase();
  const random = Math.floor(Math.random() * 90 + 10);
  return `NX-${time}${random}`;
}

export async function submitLeadAction(
  values: LeadFormValues,
): Promise<LeadActionState> {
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
  const leadId = createLeadId();

  const text = [
    '🚀 Новая заявка с сайта NEXCORE',
    '',
    `🆔 Номер: ${leadId}`,
    `👤 Имя: ${name}`,
    `📱 Контакт: ${contact}`,
    `🛠 Задача: ${SERVICE_LABELS[service]}`,
    ...(comment ? [`💬 Детали: ${comment}`] : []),
  ].join('\n');

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    if (process.env.NODE_ENV === 'production') {
      console.error(
        '[NEXCORE LEAD] Telegram credentials are not configured. Lead was not sent.',
        { leadId },
      );

      return {
        success: false,
        message:
          'Не удалось отправить заявку. Напишите нам в Telegram напрямую.',
      };
    }

    console.info('[NEXCORE LEAD - TEST MODE]\n' + text);

    return {
      success: true,
      message: 'Тестовая заявка принята локально.',
      leadId,
    };
  }

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text,
        }),
        cache: 'no-store',
      },
    );

    if (!response.ok) {
      console.error('Telegram API error:', await response.text());
      return {
        success: false,
        message:
          'Не удалось отправить заявку. Напишите нам в Telegram напрямую.',
      };
    }

    return {
      success: true,
      message: 'Заявка отправлена! Свяжемся с вами в ближайшее время.',
      leadId,
    };
  } catch (error) {
    console.error('Telegram request failed:', error);
    return {
      success: false,
      message: 'Ошибка сети. Попробуйте ещё раз или напишите в Telegram.',
    };
  }
}
