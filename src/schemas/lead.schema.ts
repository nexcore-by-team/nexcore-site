import { z } from 'zod';

export const serviceTypes = [
  'landing',
  'multipage',
  'redesign',
  'other',
] as const;

function validContact(value: string): boolean {
  if (/^@[A-Za-z0-9_]{4,32}$/.test(value)) return true;
  if (!/^\+?[\d\s()-]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export const leadSchema = z.object({
  name: z.string().trim().min(2, 'Укажите имя').max(80, 'Слишком длинное имя'),
  contact: z
    .string()
    .trim()
    .max(100, 'Слишком длинный контакт')
    .refine(validContact, 'Укажите телефон или @username'),
  service: z.enum(serviceTypes, { message: 'Выберите задачу' }),
  comment: z.string().trim().max(500, 'Максимум 500 символов').optional(),
  consent: z.boolean().refine((value) => value === true, {
    message: 'Подтвердите согласие',
  }),
  website: z.string().max(0, 'Не удалось отправить заявку').optional(),
});

export type LeadFormValues = z.infer<typeof leadSchema>;
