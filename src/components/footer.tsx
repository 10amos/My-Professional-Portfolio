import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return <footer className="footer"><div className="shell"><div className="footer-top"><Link className="brand footer-brand" href="/"><span>Professional Journey<span className="brand-dot">.</span></span></Link><p>Good work starts with a good conversation.</p><a href="/#contact">LET&apos;S CONNECT <ArrowUpRight size={15} /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} AMOS SUNDAY. ALL RIGHTS RESERVED.</span><span>BUILT WITH INTENTION. <span className="footer-star">✳</span></span><a href="#top">BACK TO TOP ↑</a></div></div></footer>;
}
