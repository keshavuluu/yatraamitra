import { z } from "zod";

export const phoneSchema = z.string().regex(/^\d{10}$/);

export const phoneRequestSchema = z.object({
  phone: phoneSchema
});

export const otpVerificationSchema = z.object({
  phone: phoneSchema,
  otp: z.string().regex(/^\d{4}$/)
});

export const passwordLoginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(256),
  rememberMe: z.boolean().default(false)
});

export async function readJson(request: Request): Promise<unknown | null> {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export function getMsg91Config() {
  const authKey = process.env.MSG91_AUTH_KEY;
  const templateId = process.env.MSG91_TEMPLATE_ID;

  if (!authKey || !templateId) {
    throw new Error("MSG91 configuration is missing.");
  }

  return { authKey, templateId };
}

export function getIndianPhone(phone: string) {
  return `91${phone}`;
}
