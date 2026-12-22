import { pageHeroes } from "../../data/page-heroes";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Image from "next/image";
import {notFound} from "next/navigation";
import records from "@/data/birla-pages.json";
export function generateStaticParams(){return Object.keys(records).map(slug=>({slug}));}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const item=records[slug as keyof typeof records];if(!item)notFound();return <><SiteHeader/><main><section
  className={`birla-inner-hero premium-inner-hero ${
    (pageHeroes[slug]?.image ?? item.image)
      ? "has-photo"
      : "no-photo"
  }`}
>
  {(pageHeroes[slug]?.image ?? item.image) && (
    <Image
      src={pageHeroes[slug]?.image ?? item.image}
      alt={item.title}
      fill
      priority
      sizes="100vw"
      style={{
        objectFit: "cover",
        objectPosition:
          pageHeroes[slug]?.position ?? "50% 35%",
      }}
    />
  )}

  <div className="premium-inner-hero-content">
    <div className="premium-inner-eyebrow">
      BIRLA OPEN MINDS · BKT CAMPUS
    </div>

    <h1>{item.title}</h1>

    {pageHeroes[slug]?.subtitle && (
      <p>{pageHeroes[slug].subtitle}</p>
    )}
  </div>
</section><section className="container birla-inner-copy">{item.notice&&<p><strong>{item.notice}</strong></p>}{item.paragraphs.map((t,i)=><p key={i}>{t}</p>)}{item.tables.map((table,i)=><div className="birla-table-wrap" key={i}><table><tbody>{table.map((row,j)=><tr key={j}>{row.map((cell,k)=>j===0?<th key={k}>{cell}</th>:<td key={k}>{cell}</td>)}</tr>)}</tbody></table></div>)}<a className="brand-button" href={item.source}>View original school information</a></section></main><SiteFooter/></>}

