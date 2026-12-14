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
    .min(2, "Укажите имя (минимум 2 символа)")
    .max(80, "Слишком длинное имя"),
  contact: z
    .string()
    .trim()
    .min(4, "Укажите телефон или @username в Telegram")
    .max(100, "Слишком длинный контакт"),
  service: z.enum(serviceTypes, {
    message: "Выберите тип задачи",
  }),
});

export type LeadFormValues = z.infer<typeof leadSchema>;