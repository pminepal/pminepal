import Link from "next/link";
import { Calendar, PlayCircle, Image as ImageIcon } from "lucide-react";

export default function PastEventsPage() {
  const events = [
    {
      title: "PMI® Nepal Annual Symposium 2024",
      date: "September 15, 2024",
      type: "Symposium",
      desc: "Our flagship annual event bringing together hundreds of project professionals to discuss the future of project management, AI integration, and leadership.",
      img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop",
    },
    {
      title: "Agile Transformation Workshop",
      date: "July 22, 2024",
      type: "Workshop",
      desc: "A hands-on workshop led by industry experts covering practical strategies for implementing agile methodologies in traditional enterprise environments.",
      img: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop",
    },
    {
      title: "Leadership in Times of Crisis",
      date: "May 10, 2024",
      type: "Panel Discussion",
      desc: "An engaging panel discussion featuring past chapter presidents and leading CEOs on navigating projects through economic and social uncertainties.",
      img: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=800&auto=format&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-[#111111] selection:bg-[#4f17a8] selection:text-white">
      {/* Hero */}
      <section className="pt-24 pb-16 bg-white border-b border-gray-100 text-center">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
          <div className="w-16 h-16 bg-PMIbd-light/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <ImageIcon className="w-8 h-8 text-[#4f17a8]" />
          </div>
          <span className="text-[#F37021] font-bold tracking-widest uppercase text-sm mb-4 block">
            Events
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-[#4f17a8]">
            Past Events & Media Gallery
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Relive the highlights from our previous symposiums, workshops, and
            networking sessions. A showcase of the vibrant PMI® Nepal community
            in action.
          </p>
        </div>
      </section>

      {/* Events List */}
      <section className="py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {events.map((event, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8 items-center animate-fade-in-up"
              style={{
                animationDelay: i * 100 + "ms",
                animationFillMode: "both",
              }}
            >
              <div className="w-full md:w-5/12 aspect-video rounded-2xl overflow-hidden shadow-md relative group cursor-pointer flex-shrink-0">
                <img
                  src={event.img}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <PlayCircle className="w-16 h-16 text-white drop-shadow-md" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="bg-[#4f17a8]/10 text-[#4f17a8] font-bold px-3 py-1 rounded-full text-sm">
                    {event.type}
                  </span>
                  <span className="flex items-center gap-1.5 text-gray-500 text-sm font-medium">
                    <Calendar className="w-4 h-4" /> {event.date}
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  {event.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg mb-6">
                  {event.desc}
                </p>
                <div className="flex gap-4">
                  <button className="text-[#4f17a8] font-bold hover:underline">
                    View Gallery
                  </button>
                  <button className="text-[#F37021] font-bold hover:underline">
                    Watch Highlights
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] text-white text-center">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
            Do not miss our next event
          </h2>
          <p className="text-xl mb-8 leading-relaxed">
            Check out the event calendar for upcoming workshops, seminars, and
            networking opportunities.
          </p>
          <Link
            href="/events"
            className="inline-block bg-white text-[#4f17a8] px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-gray-50 transition-colors"
          >
            View Event Calendar
          </Link>
        </div>
      </section>
    </div>
  );
}
