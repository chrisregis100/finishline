import { z } from "zod";

export const courseSchema = z
  .object({
    title: z.string().trim().min(2, "Give it a name.").max(120),
    sourceUrl: z
      .string()
      .trim()
      .max(400)
      .refine((value) => value === "" || /^https?:\/\/\S+$/.test(value), "Use a full http(s) link."),
    kind: z.enum(["course", "book", "program"]),
    unitLabel: z.string().trim().min(2, "Name the units.").max(24),
    totalUnits: z.coerce.number().int().min(1, "At least one unit.").max(10000),
    startingUnits: z.coerce.number().int().min(0).max(10000),
  })
  .refine((value) => value.startingUnits <= value.totalUnits, {
    message: "Units already done can't pass the total.",
    path: ["startingUnits"],
  });

export const paceSchema = z.object({
  minutesPerDay: z.coerce
    .number()
    .int()
    .refine((value) => [15, 25, 45, 60].includes(value), "Choose 15, 25, 45, or 60 minutes."),
  daysPerWeek: z.coerce.number().int().min(3).max(7),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a start date."),
  timezone: z.string().trim().min(1).max(80).default("UTC"),
});

export const signUpSchema = z
  .object({
    name: z.string().trim().min(2, "Add your name.").max(80),
    email: z.string().trim().email("Use a real email.").max(160),
    password: z.string().min(8, "Use at least 8 characters.").max(128),
    confirm: z.string(),
  })
  .refine((value) => value.password === value.confirm, {
    message: "Those passwords don't match.",
    path: ["confirm"],
  });

export const signInSchema = z.object({
  email: z.string().trim().email("Use a real email."),
  password: z.string().min(1, "Enter your password.").max(128),
  next: z.string().optional(),
});

export const checkInSchema = z.object({
  outcome: z.enum(["done", "partly", "missed"]),
  note: z.string().trim().max(500).default(""),
  clientId: z.string().trim().min(8).max(80),
});

export const reviewSchema = z.object({
  week: z.coerce.number().int().min(1).max(4),
  decision: z.enum(["keep", "adjust"]),
  minutesPerDay: z.coerce.number().int().optional(),
  daysPerWeek: z.coerce.number().int().min(3).max(7).optional(),
});

export const refundRequestSchema = z.object({
  note: z.string().trim().max(500).default(""),
});

export const profileSchema = z.object({
  name: z.string().trim().min(2).max(80),
});

export const emailChangeSchema = z.object({
  email: z.string().trim().email("Use a real email.").max(160),
  password: z.string().min(1, "Enter your current password."),
});

export const passwordChangeSchema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password."),
    newPassword: z.string().min(8, "Use at least 8 characters.").max(128),
    confirm: z.string(),
  })
  .refine((value) => value.newPassword === value.confirm, {
    message: "Those passwords don't match.",
    path: ["confirm"],
  });

export const deleteAccountSchema = z.object({
  password: z.string().min(1, "Enter your password."),
  confirm: z.literal("DELETE", { message: 'Type DELETE to confirm.' }),
  understand: z.literal("yes", { message: "Confirm that you understand the refund rule." }),
});

export function fieldErrors(error: z.ZodError) {
  const fields: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fields[key]) fields[key] = issue.message;
  }
  return fields;
}

export type FieldErrors = Record<string, string>;
