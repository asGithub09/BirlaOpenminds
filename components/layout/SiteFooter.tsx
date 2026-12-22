import Link from "next/link";
import Image from "next/image";
import CopyrightYear from "./CopyrightYear";
import {navigation} from "@/data/navigation";
export default function SiteFooter() {return <footer className="reference-footer"><div className="container"><div className="footer-top"><Link href="/">
        <Image
      src="/brand/birla-approved.webp"
      alt="Birla Open Minds International School BKT Campus"
      width={165}
      height={119}
      unoptimized
    /></Link><div className="footer-contact"><a href="tel:+917388807999">+91 7388807999</a><a href="mailto:admissions.bktlko@birlaopenminds.com">admissions.bktlko@birlaopenminds.com</a><span>Bakshi Ka Talab, Sitapur Road, Lucknow</span></div></div><div className="footer-columns">{navigation.filter(n=>n.columns).map(n=><div className="footer-column" key={n.label}><h4>{n.label}</h4>{n.columns?.flat().map(l=><Link key={l.href} href={l.href}>{l.label}</Link>)}</div>)}<div className="footer-column"><h4>Connect</h4><Link href="/admission">Admissions</Link><Link href="/career">Careers</Link><Link href="/contact">Contact</Link><Link href="/blog">Blogs</Link></div></div><div className="footer-bottom"><span><CopyrightYear /> Birla Open Minds. All Rights Reserved.</span></div></div></footer>}
