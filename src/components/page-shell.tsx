import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

export function PageShell({ children }: { children: React.ReactNode }) {
  return <div id="top"><Header /><main id="main">{children}</main><Footer /></div>;
}

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <section className="shell page-intro"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lead">{description}</p></section>;
}
