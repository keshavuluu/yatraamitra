import Image from "next/image";
import Link from "next/link";
import { company } from "@/config/company";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-3">
        <Link href="/" className="flex items-center gap-3" aria-label="YatraaMitra home">
          <Image src={company.logoPath} alt="YatraaMitra logo" width={240} height={80} priority className="h-auto max-h-14 w-auto object-contain" />
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-[#102B50] md:flex">
          <Link href="/">Home</Link>
          <Link href="/packages">Packages</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/agent/register">Become an Agent</Link>
        </nav>
        <Link href="/agent/login" className="rounded-lg bg-[#102B50] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#193d6d]">Agent Login</Link>
      </div>
    </header>
  );
}
