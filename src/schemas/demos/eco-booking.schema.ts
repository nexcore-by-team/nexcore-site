import { z } from 'zod';

export const ecoBookingSchema = z.object({
  cabinId: z.string().min(1, 'Выберите домик'),
  checkIn: z.string().min(1, 'Укажите дату заезда'),
  nights: z
    .number({ error: 'Укажите количество ночей' })
    .int('Количество ночей должно быть целым')
    .min(1, 'Минимум 1 ночь')
    .max(14, 'Максимум 14 ночей'),
  guests: z
    .number({ error: 'Укажите количество гостей' })
    .int('Количество гостей должно быть целым')
    .min(1, 'Минимум 1 гость')
    .max(6, 'Максимум 6 гостей'),
  addons: z.array(z.string()),
  guestName: z
    .string()
    .trim()
    .min(2, 'Укажите имя (минимум 2 символа)')
    .max(80, 'Слишком длинное имя'),
  guestPhone: z
    .string()
    .trim()
    .min(7, 'Укажите телефон или Telegram')
    .max(40, 'Слишком длинный контакт'),
  comment: z
    .string()
    .trim()
    .max(500, 'Максимум 500 символов')
    .optional(),
});

export type EcoBookingFormValues = z.infer<typeof ecoBookingSchema>;
