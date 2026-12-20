import type { NextConfig } from "next";

// Bill reimbursement claim form (Google Apps Script web app).
// If the form's web app URL ever changes, update it here only: the site links
// to /claim, which redirects to this address. Link to the form's start page,
// never to a specific claim (no `rid=`).
const CLAIM_FORM_URL =
  "https://script.google.com/macros/s/AKfycbwR69IHzRXKk68vAoswLVM1yml-3a_G5rfWGYVFUuOSJsUg66xbwNg2SKBaLV9baMU3/exec";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/claim", destination: CLAIM_FORM_URL, permanent: false },
    ];
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.pmibdchapter.org',
      },
      {
        protocol: 'https',
        hostname: 'pmibdchapter.org',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'cuubwwmxicczyohludij.supabase.co',
      },
    ],
  },
};

export default nextConfig;
