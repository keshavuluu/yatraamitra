import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function AdminInfoPage() {
  return <><Header /><main className="mx-auto min-h-[55vh] max-w-3xl px-5 py-20"><h1 className="text-3xl font-bold text-[#102B50]">Administration</h1><p className="mt-4 leading-7 text-slate-600">The owner dashboard will be implemented with secure authentication and server-side permissions in a later phase. This placeholder is not an admin login and must not be used to manage production data.</p></main><Footer /></>;
}
