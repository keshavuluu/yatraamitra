import { z } from "zod";

export const phoneSchema = z.string().regex(/^\d{10}$/);

export const phoneRequestSchema = z.object({
  phone: phoneSchema
});

export const otpVerificationSchema = z.object({
  phone: phoneSchema,
  otp: z.string().regex(/^\d{6}$/)
});

export const passwordLoginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(256),
  rememberMe: z.boolean().default(false)
});

export const agentRegistrationSchema = z.object({
  agencyName: z.string().trim().min(2).max(160),
  agencyAddress: z.string().trim().min(5).max(500),
  businessDescription: z.string().trim().min(20).max(1500),
  fullName: z.string().trim().min(2).max(120),
  phone: z.string().trim().regex(/^\d{10}$/),
  email: z.string().trim().email().max(254),
  city: z.string().trim().min(2).max(100),
  state: z.string().trim().min(2).max(100),
  country: z.string().trim().min(2).max(100),
  panNumber: z.string().trim().regex(/^[A-Z]{5}[0-9]{4}[A-Z]$/),
  aadhaarNumber: z.string().trim().regex(/^\d{12}$/),
  gstNumber: z.string().trim().max(15).optional(),
  registrationNumber: z.string().trim().max(80).optional(),
  accountHolder: z.string().trim().min(2).max(120),
  bankName: z.string().trim().min(2).max(120)
});

export async function readJson(request: Request): Promise<unknown | null> {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export function getIndianPhoneE164(phone: string) {
  return `+91${phone}`;
}
