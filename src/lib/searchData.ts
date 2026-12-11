import { isBuildInProgressPath } from "@/lib/buildStatus";

const allSearchablePages = [
  {
    title: "Home",
    path: "/",
    category: "PAGE",
    snippet: "Join 1300+ project professionals across Nepal — for events, mentoring, certifications, and a network that grows your career from day one. Why join PMI® Nepal?"
  },
  {
    title: "About PMI® Nepal",
    path: "/about",
    category: "PAGE",
    snippet: "Learn more about the PMI® Nepal Chapter, our mission, vision, and how to get connected with local project management leaders."
  },
  {
    title: "Why Join PMI® Nepal",
    path: "/why-join",
    category: "PAGE",
    snippet: "Why Join PMI® Nepal? PMI® membership signifies that you're serious about your project management career and your professional development."
  },
  {
    title: "Volunteer",
    path: "/open-roles",
    category: "PAGE",
    snippet: "Not a member yet? Join the chapter first. Discover open roles and apply to become a volunteer for upcoming events and initiatives."
  },
  {
    title: "Mentorship Program",
    path: "/mentorship",
    category: "PAGE",
    snippet: "Accelerate your career with the PMI® Mentorship Programme. A 4-month guided journey connecting experienced project leaders with aspiring professionals."
  },
  {
    title: "Board of Directors",
    path: "/board",
    category: "PAGE",
    snippet: "Meet the PMI® Nepal Chapter Board of Directors, a dedicated team of elected volunteer leaders committed to advancing the project management profession."
  },
  {
    title: "Past Presidents",
    path: "/past-presidents",
    category: "PAGE",
    snippet: "Honoring the visionary leaders who have served as President of PMI® Nepal Chapter since our founding."
  },
  {
    title: "Events Calendar",
    path: "/events",
    category: "PAGE",
    snippet: "Explore upcoming events, workshops, seminars, and networking sessions hosted by the PMI® Nepal Chapter."
  },
  { title: "Courses", path: "/courses", category: "PAGE", snippet: "Browse project management courses, pricing, instructors, duration, and enrolment options." },
  { title: "Media Gallery", path: "/gallery", category: "PAGE", snippet: "Explore photos and YouTube videos from PMI Nepal events, workshops, networking sessions, and community gatherings." },
  { title: "Chapter By Laws", path: "/chapter-bylaws", category: "PAGE", snippet: "Read and download the PMI Nepal Chapter by laws and governing documents (PDF and Word)." },
  { title: "Contact PMI Nepal", path: "/contact", category: "PAGE", snippet: "Get in touch with PMI Nepal Chapter in Kathmandu for questions, partnerships, and support." },
  { title: "News and Updates", path: "/news", category: "PAGE", snippet: "Read the latest PMI Nepal Chapter news, announcements, insights, and community updates." },
  { title: "Past Events", path: "/past-events", category: "PAGE", snippet: "Review past PMI Nepal events, programs, workshops, and chapter activities." },
  { title: "Sponsorship", path: "/sponsorship", category: "PAGE", snippet: "Partner with PMI Nepal through sponsorship opportunities and support project management in Nepal." },
  { title: "Awards", path: "/awards", category: "PAGE", snippet: "Celebrate PMI Nepal awards and recognition for project management professionals and contributors." },
  { title: "Speaker Opportunities", path: "/speaker-opportunities", category: "PAGE", snippet: "Share your expertise with the PMI Nepal community through speaking opportunities." },
  { title: "Mentor Directory", path: "/mentor-directory", category: "PAGE", snippet: "Find experienced project management mentors and explore their expertise." },
  { title: "Past Presidents", path: "/past-presidents", category: "PAGE", snippet: "Honoring the visionary leaders who have served as President of PMI® Nepal Chapter since our founding." },
  { title: "Ten Year Club", path: "/ten-year-club", category: "PAGE", snippet: "Recognizing long-standing PMI Nepal members and their contribution to the chapter." },
  { title: "Privacy Policy", path: "/privacy", category: "PAGE", snippet: "Read the PMI Nepal Chapter privacy policy and information handling practices." },
  { title: "Terms and Conditions", path: "/terms", category: "PAGE", snippet: "Read the terms and conditions for using the PMI Nepal Chapter website." }
];

export const searchablePages = allSearchablePages.filter(
  (page) => !isBuildInProgressPath(page.path),
);
