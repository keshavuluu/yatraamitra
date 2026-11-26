import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { company } from "@/config/company";

const highlights = [
  ["Domestic holidays", "Explore destinations across India."],
  ["International holidays", "Plan your next trip beyond borders."],
  ["B2B travel partnership", "Connect with our team to discuss agent registration."]
];

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative overflow-hidden bg-gradient-to-br from-[#102B50] via-[#163b68] to-[#102B50] text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-24 md:grid-cols-2 md:py-32">
            <div>
              <p className="mb-4 inline-flex rounded-full border border-white/25 px-4 py-2 text-sm text-blue-100">Your Trusted Travel Partner</p>
              <h1 className="max-w-2xl text-4xl font-bold leading-tight md:text-6xl">Every journey begins with the right partner.</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">Discover holiday possibilities and build your travel business partnership with YatraaMitra.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/packages" className="rounded-lg bg-[#F07819] px-6 py-3 font-semibold text-white hover:bg-orange-600">Explore Packages</Link>
                <Link href="/agent/register" className="rounded-lg border border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10">Become an Agent</Link>
              </div>
            </div>
            <div className="rounded-3xl border border-white/15 bg-white/10 p-8 shadow-2xl backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-300">Travel with confidence</p>
              <h2 className="mt-4 text-3xl font-bold">Let’s plan your next journey.</h2>
              <p className="mt-4 leading-7 text-blue-100">Tell us where you would like to go. Our team will get in touch to discuss your travel enquiry.</p>
              <Link href="/contact" className="mt-7 inline-flex rounded-lg bg-white px-5 py-3 font-semibold text-[#102B50]">Send an enquiry</Link>
            </div>
          </div>
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[36px] border-[#F07819]/20" />
          <div className="absolute -bottom-28 right-1/3 h-72 w-72 rounded-full border-[28px] border-[#147A55]/25" />
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20">
          <div className="max-w-2xl">
            <p className="font-semibold uppercase tracking-widest text-[#147A55]">Explore with us</p>
            <h2 className="mt-3 text-3xl font-bold text-[#102B50] md:text-4xl">Travel opportunities for every kind of journey</h2>
            <p className="mt-4 leading-7 text-slate-600">Browse our travel categories or contact our team to discuss your requirements.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {highlights.map(([title, description]) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-5 h-1.5 w-14 rounded-full bg-[#F07819]" />
                <h3 className="text-xl font-bold text-[#102B50]">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{description}</p>
                <Link href={title.includes("B2B") ? "/agent/register" : "/packages"} className="mt-6 inline-block font-semibold text-[#147A55]">Learn more →</Link>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-slate-50">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-16 md:flex-row md:items-center">
            <div><h2 className="text-3xl font-bold text-[#102B50]">Have a destination in mind?</h2><p className="mt-2 text-slate-600">Contact the YatraaMitra team to start your enquiry.</p></div>
            <Link href="/contact" className="rounded-lg bg-[#102B50] px-6 py-3 font-semibold text-white">Contact our team</Link>
          </div>
        </section>
      </main>
      <Footer />
      <a href={company.whatsappLink} target="_blank" rel="noreferrer" aria-label="Chat with YatraaMitra on WhatsApp" className="fixed bottom-5 right-5 z-40 rounded-full bg-[#147A55] px-5 py-3 font-semibold text-white shadow-xl">WhatsApp</a>
    </>
  );
}
