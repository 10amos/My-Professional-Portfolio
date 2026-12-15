import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.RENDER_EXTERNAL_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Amos Sunday | Engineering what's next", template: "%s | Amos Sunday" },
  description: "Amos Sunday builds thoughtful digital products and resilient enterprise technology.",
  openGraph: {
    title: "Amos Sunday | Engineering what's next",
    description: "Full-stack engineering, enterprise infrastructure, and solutions architecture.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

const themeScript = `try{var t=localStorage.getItem('theme');document.documentElement.classList.toggle('dark',t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))}catch(e){document.documentElement.classList.toggle('dark',matchMedia('(prefers-color-scheme: dark)').matches)}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body suppressHydrationWarning>
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
        <a className="whatsapp-float" href="https://wa.me/2348163951582" target="_blank" rel="noopener noreferrer" aria-label="Chat with Amos on WhatsApp" title="Chat on WhatsApp">
          <MessageCircle size={26} aria-hidden="true" />
        </a>
      </body>
    </html>
  );
}
