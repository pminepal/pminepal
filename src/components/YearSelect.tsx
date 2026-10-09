"use client";

import { useRouter } from "next/navigation";

export function YearSelect({ selectedYear }: { selectedYear: number }) {
  const router = useRouter();

  return (
    <select 
      name="year" 
      value={selectedYear}
      onChange={(e) => {
        router.push(`/events?year=${e.target.value}`);
      }}
      className="appearance-none bg-transparent text-xl font-bold px-8 py-2 border-2 border-white/20 rounded cursor-pointer hover:border-white/40 focus:outline-none [&>option]:text-black"
    >
      {[selectedYear + 2, selectedYear + 1, selectedYear, selectedYear - 1, selectedYear - 2, selectedYear - 3].sort().reverse().map(y => (
        <option key={y} value={y}>{y}</option>
      ))}
    </select>
  );
}
