import Link from "next/link";
import { company } from "@/config/company";

export function Footer() {
  return (
    <footer className="bg-[#102B50] text-white">
      <div className="mx-auto grid max-w-7xl gap-9 px-5 py-12 md:grid-cols-3">
        <div>
          <h2 className="text-2xl font-bold">YatraaMitra</h2>
          <p className="mt-2 text-sm text-blue-100">{company.tagline}</p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-blue-100">Your travel partnership starts here. Contact our team for holiday package enquiries and B2B partnership information.</p>
        </div>
        <div>
          <h3 className="font-semibold">Quick links</h3>
          <div className="mt-4 grid gap-2 text-sm text-blue-100">
            <Link href="/packages">Holiday Packages</Link>
            <Link href="/about">About Us</Link>
            <Link href="/contact">Contact Us</Link>
            <Link href="/agent/register">Become an Agent</Link>
          </div>
        </div>
        <div>
          <h3 className="font-semibold">Contact</h3>
          <div className="mt-4 space-y-2 text-sm text-blue-100">
            <p>{company.address}</p>
            <p><a href={company.phoneLink}>{company.phone}</a></p>
            <p><a href={company.emailLink}>{company.email}</a></p>
            <a className="inline-flex rounded-lg bg-[#F07819] px-4 py-2 font-semibold text-white" href={company.whatsappLink} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/15 px-5 py-4 text-center text-xs text-blue-100">© {new Date().getFullYear()} {company.name}. All rights reserved.</div>
    </footer>
  );
}
