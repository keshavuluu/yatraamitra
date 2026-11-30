import { NextRequest, NextResponse } from "next/server";
import { agentRegistrationSchema } from "@/lib/agent-auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const allowedMimeTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.oasis.opendocument.text"
]);

export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("multipart/form-data")) {
    return NextResponse.json({ error: "Submit the complete application form." }, { status: 400 });
  }

  try {
    const formData = await request.formData();
    const fields = Object.fromEntries(
      Array.from(formData.entries())
        .filter((entry): entry is [string, string] => typeof entry[1] === "string")
    );
    const parsed = agentRegistrationSchema.safeParse({
      agencyName: fields.agencyName,
      agencyAddress: fields.agencyAddress,
      businessDescription: fields.businessDescription,
      fullName: fields.fullName,
      phone: fields.phone?.replace(/\D/g, ""),
      email: fields.email?.trim().toLowerCase(),
      city: fields.city,
      state: fields.state,
      country: fields.country,
      panNumber: fields.panNumber?.trim().toUpperCase(),
      aadhaarNumber: fields.aadhaarNumber?.trim(),
      gstNumber: fields.gstNumber?.trim() || undefined,
      registrationNumber: fields.registrationNumber?.trim() || undefined,
      accountHolder: fields.accountHolder,
      bankName: fields.bankName
    });

    if (!parsed.success) {
      return NextResponse.json({ error: "Please check the required fields and document numbers." }, { status: 400 });
    }

    const admin = createSupabaseAdminClient();
    const normalizedPhone = `+91${parsed.data.phone}`;
    const normalizedEmail = parsed.data.email.toLowerCase();

    const { data: existing, error: existingError } = await admin
      .from("agent_applications")
      .select("id")
      .or(`email.eq.${normalizedEmail},phone.eq.${normalizedPhone}`)
      .limit(1)
      .maybeSingle();
    if (existingError) throw existingError;
    if (existing) {
      return NextResponse.json({ error: "An application already exists for this email or phone number." }, { status: 409 });
    }

    const reference = `YA-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    const proofFiles: Record<string, { path: string; name: string; size: number; type: string }> = {};
    const uploadedPaths: string[] = [];
    const proofNames = ["panProof", "aadhaarProof", "gstProof", "registrationProof"];

    for (const proofName of proofNames) {
      const file = formData.get(proofName);
      if (!(file instanceof File) || file.size === 0) continue;
      if (file.size > 5 * 1024 * 1024) {
        return NextResponse.json({ error: "Each supporting document must be 5 MB or smaller." }, { status: 400 });
      }
      if (!allowedMimeTypes.has(file.type)) {
        return NextResponse.json({ error: "Supporting documents must be PDF, DOC, ODT or image files." }, { status: 400 });
      }

      const extension = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
      const path = `${reference}/${proofName}.${extension}`;
      const { error: uploadError } = await admin.storage
        .from("agent-applications")
        .upload(path, file, { contentType: file.type, upsert: false });
      if (uploadError) throw uploadError;
      uploadedPaths.push(path);
      proofFiles[proofName] = { path, name: file.name, size: file.size, type: file.type };
    }

    const { data: application, error: insertError } = await admin
      .from("agent_applications")
      .insert({
        agency_name: parsed.data.agencyName,
        agency_address: parsed.data.agencyAddress,
        business_description: parsed.data.businessDescription,
        full_name: parsed.data.fullName,
        phone: normalizedPhone,
        email: normalizedEmail,
        city: parsed.data.city,
        state: parsed.data.state,
        country: parsed.data.country,
        pan_number: parsed.data.panNumber,
        aadhaar_number: parsed.data.aadhaarNumber,
        gst_number: parsed.data.gstNumber ?? null,
        registration_number: parsed.data.registrationNumber ?? null,
        account_holder: parsed.data.accountHolder,
        bank_name: parsed.data.bankName,
        proof_files: proofFiles
      })
      .select("id")
      .single();

    if (insertError) {
      await admin.storage.from("agent-applications").remove(uploadedPaths);
      throw insertError;
    }

    return NextResponse.json(
      { success: true, reference: application.id.slice(0, 8).toUpperCase() },
      { status: 201 }
    );
  } catch (error) {
    console.error("Agent registration failed.", error instanceof Error ? error.name : "Unknown error");
    return NextResponse.json({ error: "Application submission is unavailable. Please try again later." }, { status: 503 });
  }
}
