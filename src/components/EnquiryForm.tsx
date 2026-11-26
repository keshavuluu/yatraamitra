"use client";

import { FormEvent, useState } from "react";

export function EnquiryForm() {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to submit enquiry.");
      setMessage(`Thank you. Your enquiry reference is ${result.reference}.`);
      form.reset();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-[#102B50]">Send a travel enquiry</h2>
      <div className="mt-6 grid gap-4">
        <label className="grid gap-1 text-sm font-medium text-slate-700">Full name<input name="fullName" required minLength={2} maxLength={100} className="rounded-lg border border-slate-300 px-3 py-3" /></label>
        <label className="grid gap-1 text-sm font-medium text-slate-700">Phone number<input name="phone" required maxLength={20} className="rounded-lg border border-slate-300 px-3 py-3" /></label>
        <label className="grid gap-1 text-sm font-medium text-slate-700">Email<input name="email" type="email" required maxLength={254} className="rounded-lg border border-slate-300 px-3 py-3" /></label>
        <label className="grid gap-1 text-sm font-medium text-slate-700">Preferred destination<input name="destination" required maxLength={120} className="rounded-lg border border-slate-300 px-3 py-3" /></label>
        <label className="grid gap-1 text-sm font-medium text-slate-700">Travel date<input name="travelDate" type="date" className="rounded-lg border border-slate-300 px-3 py-3" /></label>
        <label className="grid gap-1 text-sm font-medium text-slate-700">Number of travellers<input name="travellers" type="number" min="1" max="30" defaultValue="1" required className="rounded-lg border border-slate-300 px-3 py-3" /></label>
        <label className="grid gap-1 text-sm font-medium text-slate-700">Message<textarea name="message" rows={3} maxLength={1500} className="rounded-lg border border-slate-300 px-3 py-3" /></label>
        <button disabled={busy} className="rounded-lg bg-[#F07819] px-5 py-3 font-semibold text-white disabled:opacity-60">{busy ? "Submitting..." : "Submit enquiry"}</button>
        {message && <p role="status" className="text-sm text-[#147A55]">{message}</p>}
      </div>
    </form>
  );
}
