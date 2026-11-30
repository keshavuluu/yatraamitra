import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const enquirySchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(20),
  email: z.string().trim().email().max(254),
  destination: z.string().trim().min(2).max(120),
  travelDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().or(z.literal("")),
  travellers: z.coerce.number().int().min(1).max(30),
  message: z.string().trim().max(1500).optional().or(z.literal(""))
});

export async function POST(request: Request) {
  const responseHeaders = { "cache-control": "private, no-store, max-age=0" };
  try {
    const body: unknown = await request.json();
    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check the form fields and try again." },
        { status: 400, headers: responseHeaders }
      );
    }

    const data = parsed.data;
    const reference = `YM-${Date.now().toString(36).toUpperCase()}`;
    const enquiry = await prisma.customerEnquiry.create({
      data: {
        reference,
        fullName: data.fullName,
        phone: data.phone,
        email: data.email,
        destination: data.destination,
        travelDate: data.travelDate ? new Date(`${data.travelDate}T00:00:00.000Z`) : null,
        travellers: data.travellers,
        message: data.message || null
      },
      select: { reference: true }
    });

    return NextResponse.json({ reference: enquiry.reference }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Enquiry service is unavailable. Please contact us directly." }, { status: 503 });
  }
}
