import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { company } from "@/config/company";
import { EnquiryForm } from "@/components/EnquiryForm";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="mx-auto grid min-h-[60vh] max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2">
        <section>
          <p className="font-semibold uppercase tracking-widest text-[#147A55]">Get in touch</p>
          <h1 className="mt-3 text-4xl font-bold text-[#102B50]">Contact YatraaMitra</h1>
          <p className="mt-4 leading-7 text-slate-600">Send us your travel requirements and our team can follow up with you.</p>
          <div className="mt-8 space-y-4 text-slate-700">
            <p><strong>Phone:</strong> <a className="text-[#147A55]" href={company.phoneLink}>{company.phone}</a></p>
            <p><strong>Email:</strong> <a className="text-[#147A55]" href={company.emailLink}>{company.email}</a></p>
            <p><strong>Address:</strong> {company.address}</p>
            <p><a className="font-semibold text-[#147A55]" href={company.whatsappLink} target="_blank" rel="noreferrer">Message us on WhatsApp →</a></p>
          </div>
        </section>
        <EnquiryForm />
      </main>
      <Footer />
    </>
  );
}
