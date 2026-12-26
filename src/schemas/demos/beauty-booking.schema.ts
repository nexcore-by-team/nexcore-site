import { z } from 'zod';

export const beautyBookingSchema = z.object({
  serviceId: z.string().min(1, 'Выберите услугу'),
  masterId: z.string().min(1, 'Выберите мастера'),
  date: z.string().min(1, 'Укажите желаемую дату'),
  timeSlot: z.string().min(1, 'Выберите удобное время'),
  clientName: z
    .string()
    .trim()
    .min(2, 'Укажите имя (минимум 2 символа)')
    .max(80, 'Слишком длинное имя'),
  clientPhone: z
    .string()
    .trim()
    .min(7, 'Укажите телефон (минимум 7 цифр)')
    .max(40, 'Слишком длинный номер'),
  firstVisitPromo: z.boolean(),
});

export type BeautyBookingFormValues = z.infer<typeof beautyBookingSchema>;
