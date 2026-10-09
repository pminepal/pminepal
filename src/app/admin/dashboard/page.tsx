import { prisma } from "@/lib/prisma";
import { Users, CalendarDays, ClipboardList, TrendingUp } from "lucide-react";
import Link from "next/link";

export default async function AdminDashboardPage() {
  const eventsCount = await prisma.event.count();
  const boardCount = await prisma.boardMember.count();
  const applicationsCount = await prisma.mentorshipApplication.count();

  const stats = [
    {
      label: "Total Events",
      value: eventsCount,
      icon: CalendarDays,
      href: "/admin/dashboard/events",
      color: "bg-blue-50 text-blue-600 border-blue-100",
    },
    {
      label: "Applications",
      value: applicationsCount,
      icon: Users,
      href: "/admin/dashboard/applications",
      color: "bg-purple-50 text-purple-600 border-purple-100",
    },
    {
      label: "Board Members",
      value: boardCount,
      icon: Users,
      href: "/admin/dashboard/board",
      color: "bg-orange-50 text-orange-600 border-orange-100",
    },
    {
      label: "Active Surveys",
      value: 0,
      icon: ClipboardList,
      href: "/admin/dashboard/surveys",
      color: "bg-emerald-50 text-emerald-600 border-emerald-100",
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Welcome Banner */}
      <div className="bg-[#005E9E] rounded-3xl p-8 text-white shadow-xl shadow-[#005E9E]/10 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="relative z-10">
          <h2 className="text-3xl font-extrabold mb-2">
            Welcome back, Admin 👋
          </h2>
          <p className="text-white/80 font-medium max-w-lg leading-relaxed">
            Here is what's happening with PMI Nepal today. You have{" "}
            <span className="font-bold text-white">{eventsCount}</span> active
            events scheduled.
          </p>
        </div>
        <div className="relative z-10 flex gap-3">
          <Link
            href="/admin/dashboard/events"
            className="bg-white text-[#005E9E] px-6 py-3 rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-sm"
          >
            Manage Events
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Link
              key={idx}
              href={stat.href}
              className="bg-white p-6 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-100 flex items-start justify-between group hover:border-[#005E9E]/20 transition-colors"
            >
              <div>
                <p className="text-gray-400 font-bold text-xs uppercase tracking-wider mb-2">
                  {stat.label}
                </p>
                <p className="text-4xl font-extrabold text-[#111111]">
                  {stat.value}
                </p>
              </div>
              <div className={`p-3 rounded-2xl border ${stat.color}`}>
                <Icon className="w-6 h-6" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick Actions / Recent Activity (Placeholders) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-100 p-8">
          <h3 className="text-lg font-bold text-[#111111] mb-6">
            Recent Registrations
          </h3>
          <div className="flex flex-col items-center justify-center py-12 text-gray-400 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
            <ClipboardList className="w-12 h-12 mb-3 opacity-20" />
            <p className="font-medium text-sm">
              No recent registrations found.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-100 p-8">
          <h3 className="text-lg font-bold text-[#111111] mb-6">Quick Links</h3>
          <div className="space-y-3">
            {[
              {
                label: "Review Mentor / Mentee Applications",
                href: "/admin/dashboard/applications",
              },
              { label: "Add New Event", href: "/admin/dashboard/events" },
              { label: "Update Board Member", href: "/admin/dashboard/board" },
              { label: "View Contacts", href: "/admin/dashboard/contacts" },
            ].map((link, i) => (
              <Link
                key={i}
                href={link.href}
                className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 hover:bg-[#005E9E]/5 text-[#111111] hover:text-[#005E9E] font-semibold transition-colors border border-transparent hover:border-[#005E9E]/10"
              >
                {link.label}
                <TrendingUp className="w-4 h-4 opacity-50" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
