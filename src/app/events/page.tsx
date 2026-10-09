import { getEvents } from "@/app/actions/events";
import Link from "next/link";
import { Calendar as CalendarIcon } from "lucide-react";
import { YearSelect } from "@/components/YearSelect";

export default async function EventsPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const { events, error } = await getEvents();
  
  // Year filtering logic
  const currentYear = new Date().getFullYear();
  const selectedYear = parseInt((searchParams.year as string) || currentYear.toString());
  const filterUpcoming = searchParams.filter === 'upcoming';
  
  const now = new Date();
  
  // Filter events by selected year and filter
  let filteredEvents = events?.filter(e => new Date(e.date).getFullYear() === selectedYear) || [];
  if (filterUpcoming) {
    filteredEvents = filteredEvents.filter(e => new Date(e.date) >= now);
  }
  
  // Stats
  const total = filteredEvents.length;
  const upcoming = filteredEvents.filter(e => new Date(e.date) >= now).length;
  const completed = total - upcoming;

  // Group into Quarters
  const quarters = [
    { num: 1, name: "Quarter 1", range: "January – March", events: [] as typeof filteredEvents },
    { num: 2, name: "Quarter 2", range: "April – June", events: [] as typeof filteredEvents },
    { num: 3, name: "Quarter 3", range: "July – September", events: [] as typeof filteredEvents },
    { num: 4, name: "Quarter 4", range: "October – December", events: [] as typeof filteredEvents }
  ];

  const gradients = [
    { bg: "bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] text-white border-transparent", headerBg: "bg-white/10", textPrimary: "text-white", textSecondary: "text-white/70", dateBg: "bg-white/10 hover:bg-white hover:text-[#100522]", linkHover: "group-hover:text-[#c084fc]" },
    { bg: "bg-[#f8f5f0] text-[#111111] border-transparent", headerBg: "bg-white/50", textPrimary: "text-[#111111]", textSecondary: "text-gray-600", dateBg: "bg-white border-gray-200 hover:bg-[#4f17a8] hover:text-white", linkHover: "group-hover:text-[#4f17a8]" },
    { bg: "bg-[linear-gradient(135deg,#05c0e1_0%,#014552_100%)] text-white border-transparent", headerBg: "bg-white/10", textPrimary: "text-white", textSecondary: "text-white/70", dateBg: "bg-white/10 hover:bg-white hover:text-[#014552]", linkHover: "group-hover:text-[#38bef4]" },
    { bg: "bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] text-white border-transparent", headerBg: "bg-white/10", textPrimary: "text-white", textSecondary: "text-white/70", dateBg: "bg-white/10 hover:bg-white hover:text-[#1a0a3d]", linkHover: "group-hover:text-[#ff6f00]" },
  ];

  filteredEvents.forEach(event => {
    const month = new Date(event.date).getMonth(); // 0-11
    const qIndex = Math.floor(month / 3);
    quarters[qIndex].events.push(event);
  });

  const currentQuarterIndex = Math.floor(now.getMonth() / 3);
  const isCurrentYear = selectedYear === currentYear;

  return (
    <div className="font-sans text-[#333333] bg-[#f9f9fa] min-h-screen">
      
      {/* Header Section */}
      <section className="bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] text-center text-white py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-center lg:items-center">
            
            <div>
              <span className="text-[#4f17a8] font-bold text-sm tracking-widest uppercase mb-2 block">Annual Programme</span>
              <h1 className="text-5xl font-light mb-8">
                {filterUpcoming ? "Upcoming Events " : "Event Calendar "}
                <strong className="font-extrabold">{selectedYear}</strong>
              </h1>
              
              <div className="flex justify-center gap-8 border-t border-gray-800 pt-8 sm:gap-12">
                <div>
                  <span className="block text-4xl font-bold text-[#F37021] mb-1">{total}</span>
                  <span className="text-sm font-semibold uppercase tracking-wider text-gray-400">Total</span>
                </div>
                <div>
                  <span className="block text-4xl font-bold text-[#009E96] mb-1">{upcoming}</span>
                  <span className="text-sm font-semibold uppercase tracking-wider text-gray-400">Upcoming</span>
                </div>
                <div>
                  <span className="block text-4xl font-bold text-[#7C6FA9] mb-1">{completed}</span>
                  <span className="text-sm font-semibold uppercase tracking-wider text-gray-400">Completed</span>
                </div>
              </div>
            </div>

            {/* Year Switcher */}
            <div className="relative bg-white/10 p-1 rounded">
              <YearSelect selectedYear={selectedYear} />
              <ChevronDownIcon className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white" />
            </div>

          </div>
        </div>
      </section>

      {/* Grid Section */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          
          {error && <p className="py-4 text-center font-bold text-red-500">{error}</p>}

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {quarters.map((q, idx) => {
              const isCurrent = isCurrentYear && idx === currentQuarterIndex;
              const theme = gradients[idx % gradients.length];
              return (
                <div key={q.num} className={`${theme.bg} rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.08)] flex flex-col h-full overflow-hidden ${isCurrent ? 'ring-4 ring-[#ff6f00] ring-offset-2 ring-offset-[#f9f9fa]' : ''}`}>
                  
                  {/* Quarter Header */}
                  <div className={`p-6 border-b border-white/10 ${theme.headerBg}`}>
                    <p className={`text-2xl font-extrabold ${theme.textPrimary} mb-1`}>{q.name}</p>
                    <p className={`text-sm font-semibold ${theme.textSecondary} mb-4`}>{q.range}</p>
                    <span className="inline-block bg-white/20 backdrop-blur-sm text-inherit text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      {q.events.length} Events
                    </span>
                  </div>

                  {/* Quarter Body */}
                  <div className="p-6 flex-1 flex flex-col gap-6">
                    {q.events.length === 0 ? (
                      <div className="text-center py-10 flex flex-col items-center justify-center h-full opacity-50">
                        <CalendarIcon className="w-10 h-10 mb-3" />
                        <span className="text-sm font-medium">No events scheduled this quarter.</span>
                      </div>
                    ) : (
                      q.events.map(event => {
                        const eventDate = new Date(event.date);
                        const isPast = eventDate < now;
                        return (
                          <div key={event.id} className="flex gap-4 group">
                            {/* Date Box */}
                            <div className={`flex-shrink-0 flex flex-col items-center justify-center w-14 h-16 rounded border border-white/10 transition-colors ${theme.dateBg}`}>
                              <span className="text-xl font-bold leading-none">{eventDate.getDate()}</span>
                              <span className="text-xs font-semibold uppercase">{eventDate.toLocaleString('default', { month: 'short' })}</span>
                            </div>
                            
                            {/* Event Info */}
                            <div>
                              <h3 className={`font-bold ${theme.textPrimary} leading-snug mb-2 transition-colors ${theme.linkHover}`}>
                                <Link href={`/events/${event.id}/register`} className="before:absolute before:inset-0 relative z-10">
                                  {event.title}
                                </Link>
                              </h3>
                              <span className={`inline-block text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded ${isPast ? 'bg-white/20 text-inherit' : 'bg-[#e6f4ea] text-[#137333]'}`}>
                                {isPast ? 'Completed' : 'Upcoming'}
                              </span>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

    </div>
  );
}

function ChevronDownIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 9 6 6 6-6"/>
    </svg>
  )
}
