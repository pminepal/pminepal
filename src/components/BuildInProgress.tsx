import { Construction } from "lucide-react";

export function BuildInProgress({ section }: { section: string }) {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#f8f5f0] px-4 py-20 text-center">
      <div className="text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#4f17a8]/10 text-[#4f17a8]">
          <Construction className="h-10 w-10" />
        </div>
        <p className="mt-8 text-center text-sm font-bold uppercase tracking-[0.2em] text-[#F37021]">
          PMI® Nepal Chapter
        </p>
        <h1 className="mt-4 text-center text-4xl font-extrabold text-[#111111] sm:text-5xl">
          {section} is being built
        </h1>
        <p className="mt-5 text-center leading-7 text-gray-600">
          This page is currently under construction. We are preparing a better
          experience and will make it available soon.
        </p>
      </div>
    </main>
  );
}
