import { z } from "zod";

export const serviceTypes = [
  "landing",
  "multipage",
  "redesign",
  "other",
] as const;

export const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Укажите имя")
    .max(80, "Слишком длинное имя"),
  contact: z
    .string()
    .trim()
    .min(4, "Укажите контакт")
    .max(100, "Слишком длинный контакт"),
  service: z.enum(serviceTypes, {
    message: "Выберите задачу",
  }),
  comment: z
    .string()
    .trim()
    .max(500, "Максимум 500 символов")
    .optional(),
  consent: z.boolean().refine((value) => value === true, {
    message: "Подтвердите согласие с политикой",
  }),
});

export type LeadFormValues = z.infer<typeof leadSchema>;
