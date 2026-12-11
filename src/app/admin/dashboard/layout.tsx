/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useState, useEffect } from "react";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { logout } from "@/app/actions/auth";
import { ToastProvider } from "@/components/admin/ToastProvider";
import {
  LayoutDashboard,
  CalendarDays,
  BookOpen,
  Users,
  Image as ImageIcon,
  MessageSquare,
  ClipboardList,
  LogOut,
    Settings,
  ChevronRight,
  Newspaper,
  FileText,
  Briefcase,
  UserPlus,
  Mic,
  Handshake,
  UserCheck,
  Menu,
  X,
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [counts, setCounts] = useState({
    enrollments: 0,
    contacts: 0,
    applications: 0,
    eventRegistrations: 0,
    surveys: 0,
  });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const { getAdminNotificationCounts } =
          await import("@/app/actions/notifications");
        const data = await getAdminNotificationCounts();
        setCounts(data);
      } catch (err) {
        console.error("Failed to fetch notification counts", err);
      }
    };
    fetchCounts();
    // Optional: poll every 30 seconds
    const interval = setInterval(fetchCounts, 30000);
    return () => clearInterval(interval);
  }, []);

  // Close sidebar on route change on mobile
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [pathname]);

  // Make record rows across admin lists behave like clickable cards. Existing
  // action links/buttons keep their own behavior and are never intercepted.
  useEffect(() => {
    const handleRecordClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest("a, button, form, input, textarea, select")) return;
      const row = target.closest("tr");
      if (!row) return;
      const detailLink = row.querySelector<HTMLAnchorElement>('a[href*="/edit"]');
      if (detailLink) {
        window.location.href = detailLink.href;
        return;
      }
      const viewButton = Array.from(row.querySelectorAll<HTMLButtonElement>("button")).find((button) => {
        const label = `${button.title} ${button.textContent}`.toLowerCase();
        return label.includes("view details") || label.includes("view full");
      });
      viewButton?.click();
    };
    const rows = document.querySelectorAll<HTMLTableRowElement>("tr");
    rows.forEach((row) => {
      const hasDetailLink = Boolean(row.querySelector('a[href*="/edit"]'));
      const hasViewButton = Array.from(row.querySelectorAll("button")).some((button) => `${button.title} ${button.textContent}`.toLowerCase().includes("view details") || `${button.title} ${button.textContent}`.toLowerCase().includes("view full"));
      if (!hasDetailLink && !hasViewButton) return;
      row.classList.add("cursor-pointer");
      row.setAttribute("title", "Click to view details");
    });
    document.addEventListener("click", handleRecordClick);
    return () => document.removeEventListener("click", handleRecordClick);
  }, [pathname]);

  const navItems = [
    { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { label: "Hero Settings", href: "/admin/dashboard/hero", icon: ImageIcon },
    {
      label: "Mentor / Mentee",
      href: "/admin/dashboard/applications",
      icon: UserCheck,
      badge: counts.applications,
    },
    { label: "Events", href: "/admin/dashboard/events", icon: CalendarDays },
    { label: "Event Registrations", href: "/admin/dashboard/event-registrations", icon: ClipboardList, badge: counts.eventRegistrations },
    { label: "Courses", href: "/admin/dashboard/courses", icon: BookOpen },
    {
      label: "Course Enrollments",
      href: "/admin/dashboard/enrollments",
      icon: BookOpen,
      badge: counts.enrollments,
    },
    { label: "Board Members", href: "/admin/dashboard/board", icon: Users },
    /*{ label: "News", href: "/admin/dashboard/news", icon: Newspaper },
    { label: "Open Roles", href: "/admin/dashboard/roles", icon: Briefcase },
    {
      label: "Mentors Directory",
      href: "/admin/dashboard/mentors",
      icon: UserPlus,
    },
    { label: "Speakers", href: "/admin/dashboard/speakers", icon: Mic },
    {
      label: "Sponsorships",
      href: "/admin/dashboard/sponsorships",
      icon: Handshake,
    },*/
    { label: "Media", href: "/admin/dashboard/gallery", icon: ImageIcon },
    { label: "Chapter By Laws", href: "/admin/dashboard/bylaws", icon: FileText },
    {
      label: "Contacts",
      href: "/admin/dashboard/contacts",
      icon: MessageSquare,
      badge: counts.contacts,
    },
    { label: "Surveys", href: "/admin/dashboard/surveys", icon: ClipboardList, badge: counts.surveys },
    { label: "Settings", href: "/admin/dashboard/settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#f9f9fa] text-[#111111] font-sans flex overflow-hidden w-full max-w-[100vw]">
      <ToastProvider />

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Modern Sidebar */}
      <aside
        className={`w-[280px] bg-white border-r border-gray-200 flex-shrink-0 flex flex-col fixed inset-y-0 left-0 z-30 shadow-sm transition-transform duration-300 ease-in-out ${isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Brand Header */}
        <div className="h-[80px] flex items-center justify-between px-6 border-b border-gray-100">
          <Link href="/admin/dashboard" className="flex items-center gap-3 group">
            <Image src="/logo.png" alt="PMI Nepal Chapter" width={145} height={55} className="h-12 w-auto object-contain transition-transform group-hover:scale-105" priority />
          </Link>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="p-2 lg:hidden text-gray-500 hover:text-gray-900"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-4">
          <p className="px-3 text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
            Menu
          </p>
          <ul className="space-y-1.5">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-xl transition-all font-semibold text-sm ${
                      isActive
                        ? "bg-[#005E9E] text-white shadow-md shadow-[#005E9E]/20"
                        : "text-gray-600 hover:bg-[#005E9E]/5 hover:text-[#005E9E]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon
                        className={`w-5 h-5 ${isActive ? "text-white" : "text-gray-400"}`}
                      />
                      {item.label}
                    </div>
                    <div className="flex items-center gap-2">
                      {item.badge ? (
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-bold ${isActive ? "bg-white text-[#005E9E]" : "bg-red-500 text-white"}`}
                        >
                          {item.badge}
                        </span>
                      ) : null}
                      {isActive && (
                        <ChevronRight className="w-4 h-4 opacity-50" />
                      )}
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer Profile */}
        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center justify-between bg-gray-50 p-3 rounded-xl border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#F37021] text-white flex items-center justify-center font-bold text-sm">
                A
              </div>
              <div className="leading-tight">
                <p className="text-sm font-bold text-[#111111]">Admin</p>
                <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">
                  Manager
                </p>
              </div>
            </div>
            <form action={logout}>
              <button
                type="submit"
                title="Logout"
                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-[280px] flex flex-col h-screen overflow-hidden w-full max-w-[100vw]">
        {/* Top Header */}
        <header className="h-[80px] bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-4 sm:px-8 sticky top-0 z-10 w-full">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 -ml-2 lg:hidden text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-lg sm:text-xl font-extrabold text-[#111111] capitalize truncate max-w-[150px] sm:max-w-none">
              {pathname.split("/").pop()?.replace("-", " ") || "Dashboard"}
            </h1>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              href="/"
              target="_blank"
              className="text-xs sm:text-sm font-semibold text-gray-500 hover:text-[#005E9E] transition-colors flex items-center gap-1 sm:gap-2"
            >
              <span className="hidden sm:inline">View Website</span>
              <span className="sm:hidden">Site</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </header>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden bg-[#f4f7fa] p-4 sm:p-6 lg:p-8 w-full">
          <div className="max-w-[1400px] mx-auto w-full px-0 sm:px-2 lg:px-4">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
