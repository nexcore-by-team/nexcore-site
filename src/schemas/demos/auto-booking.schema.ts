import { z } from 'zod';

export const autoBookingSchema = z
  .object({
    vehicleType: z.enum(['sedan', 'suv', 'minivan']),
    wheelRadius: z.enum(['r13_15', 'r16_17', 'r18_19', 'r20_22']),
    includeFullTireSwap: z.boolean(),
    extraServiceIds: z.array(z.string()),
    branchId: z.string().min(1, 'Выберите филиал'),
    date: z.string().min(1, 'Укажите дату визита'),
    timeSlot: z.string().min(1, 'Выберите удобное время'),
    carModel: z
      .string()
      .trim()
      .min(2, 'Укажите марку и модель (минимум 2 символа)')
      .max(80, 'Слишком длинное название автомобиля'),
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
  })
  .refine(
    (values) =>
      values.includeFullTireSwap || values.extraServiceIds.length > 0,
    {
      message:
        'Выберите комплексный шиномонтаж или хотя бы одну дополнительную услугу',
      path: ['extraServiceIds'],
    },
  );

export type AutoBookingFormValues = z.infer<typeof autoBookingSchema>;
