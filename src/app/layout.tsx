import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.RENDER_EXTERNAL_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Amos Sunday | Enterprise IT & Full-Stack Web", template: "%s | Amos Sunday" },
  description: "Amos Sunday builds thoughtful digital products and resilient enterprise technology.",
  icons: { icon: { url: "/amos-sunday.jpeg", type: "image/jpeg" } },
  openGraph: { title: "Amos Sunday | Enterprise IT & Full-Stack Web", description: "Full-stack engineering, enterprise infrastructure, and solutions architecture.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: "try{document.documentElement.classList.toggle('light',localStorage.getItem('theme')==='light')}catch(e){}" }} /></head><body suppressHydrationWarning><a href="#main" className="skip-link">Skip to content</a>{children}</body></html>;
}
