import { existsSync } from "node:fs";
import path from "node:path";
import { Header } from "@/components/header";
import { Hero, Capabilities, WorkAndExpertise, Experience } from "@/components/portfolio";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  const hasResume = existsSync(path.join(process.cwd(), "public", "resume.pdf"));
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const person = { "@context": "https://schema.org", "@type": "Person", name: "Amos Sunday", url: siteUrl, jobTitle: "Software Engineer and Technology Consultant" };
  const calendarUrl = process.env.NEXT_PUBLIC_CALENDAR_URL;

  return <div id="top">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
    <Header />
    <main id="main"><Hero hasResume={hasResume} /><div className="ticker"><div className="shell ticker-inner"><span>SOFTWARE ENGINEERING</span><i>✳</i><span>ENTERPRISE INFRASTRUCTURE</span><i>✳</i><span>SOLUTIONS ARCHITECTURE</span><i>✳</i><span>THOUGHTFUL EXECUTION</span></div></div><Capabilities /><WorkAndExpertise /><Experience /><Contact calendarUrl={calendarUrl} /></main>
    <Footer />
  </div>;
}
