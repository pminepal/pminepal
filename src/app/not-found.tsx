import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return <main className="flex min-h-[70vh] items-center justify-center bg-[#f8f5f0] px-4 py-20 text-center"><div className="max-w-xl"><div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#4f17a8]/10 text-[#4f17a8]"><Compass className="h-10 w-10" /></div><p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-[#F37021]">404 · Page not found</p><h1 className="mt-4 text-4xl font-extrabold text-[#111111] sm:text-5xl">This page took a wrong turn.</h1><p className="mt-5 leading-7 text-gray-600">The page you are looking for may have moved or no longer exists.</p><Link href="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#005E9E] px-6 py-3 font-bold text-white hover:bg-[#004a7c]"><ArrowLeft className="h-4 w-4" />Return home</Link></div></main>;
}
