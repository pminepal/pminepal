import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Script from "next/script";
import { ToastProvider } from "@/components/admin/ToastProvider";
import { ScrollToTop } from "@/components/layout/ScrollToTop";

// Using Inter to closely match standard sans-serif system fonts of Bootstrap 5
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PMI® Nepal Chapter",
  description: "Project Management for a Better Nepal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `
            .skiptranslate iframe, .VIpgJd-ZVi9od-ORHb-OEVmcd { display: none !important; }
            body { top: 0px !important; }
          `,
          }}
        />
      </head>
      <body
        className={`${inter.className} antialiased bg-[#f8f5f0] text-[#200f3b]`}
      >
        <Script
          src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          strategy="afterInteractive"
        />
        <Script id="google-translate-init" strategy="afterInteractive">
          {`
            function googleTranslateElementInit() {
              new google.translate.TranslateElement({pageLanguage: 'en', includedLanguages: 'ne,en', autoDisplay: false}, 'google_translate_element');
            }
          `}
        </Script>

        <div id="google_translate_element" style={{ display: "none" }}></div>
        <Header />
        <ScrollToTop />
        <main>{children}</main>
        <Footer />
        <ToastProvider />
      </body>
    </html>
  );
}
