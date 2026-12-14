import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Globe2 } from "lucide-react";
import { CountryFlag } from "@/components/common/CountryFlag";
import { InnerPageHero } from "@/components/layout/InnerPageHero";
import { SectionNavigation } from "@/components/layout/SectionNavigation";
import aboutNavigation from "@/data/about-navigation.json";
import content from "@/data/about-us.json";
import { bodyCopy, section, shell, title } from "@/lib/site-styles";

const regionFlags: Record<string, string> = { "United States": "us", Canada: "ca", "United Kingdom": "uk", India: "in" };

export function AboutUsContent() {
  const { hero, introduction, companyAtAGlance, globalReach } = content;

  return (
    <>
      <InnerPageHero pagePath="/about-us" titleId="about-page-title" title={hero.title} highlight={hero.highlight} breadcrumbLabel="About Us" description={hero.description} />
      <SectionNavigation label="About Us pages" links={aboutNavigation} layout="grid" />

      <section aria-labelledby="about-introduction" className={`copy-on-light ${section}`}>
        <div className={`${shell} grid items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] lg:gap-16`}>
          <div>
            <h2 id="about-introduction" className={title}>{introduction.title}</h2>
            <div className="mt-5 max-w-175 space-y-4">
              {introduction.paragraphs.map(paragraph => <p key={paragraph} className={bodyCopy}>{paragraph}</p>)}
            </div>
          </div>
          <div className="relative aspect-square w-full max-w-120 overflow-hidden rounded-3xl bg-[#e5f0f2] lg:justify-self-end">
            <Image src="/about-main.jpg" alt="Researchers reviewing information together in a laboratory" fill sizes="(min-width: 1024px) 40vw, (min-width: 520px) 480px, calc(100vw - 40px)" className="object-contain" />
          </div>
        </div>

        <dl aria-label="TruMinds Clinical at a glance" className={`${shell} mt-10 grid divide-y divide-[#d5e5e9] border-y border-[#d5e5e9] sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mt-14`}>
          {companyAtAGlance.map(fact => (
            <div key={fact.label} className="flex flex-col gap-2 py-5 sm:px-5 sm:first:pl-0 lg:px-8">
              <dt className="text-lg font-medium text-[#173f55]">{fact.label}</dt>
              <dd className="order-first text-4xl font-semibold tracking-tight text-[#0068a5]">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="about-reach" className="border-y border-[#d8e8ec] bg-[#eef7f8] py-10 sm:py-14">
        <div className={shell}>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <h2 id="about-reach" className="text-3xl font-semibold tracking-tight text-[#0a293d] sm:text-4xl">{globalReach.title}</h2>
              <p className={`mt-3 ${bodyCopy}`}>{globalReach.description}</p>
            </div>
            <Link href="/contact-us#our-offices" prefetch={false} className="inline-flex min-h-11 items-center gap-2 text-[#0068a5] underline-offset-4 hover:underline">
              Find our offices <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
          </div>
          <ul aria-label="Global presence regions" tabIndex={0} className="mt-6 flex flex-nowrap gap-3 overflow-x-auto pb-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0068a5]" data-country-row>
            {globalReach.regions.map(region => (
              <li key={region} className="inline-flex shrink-0 items-center gap-3 rounded-xl border border-[#d3e6ea] bg-white px-4 py-3 text-[#173f55]">
                <span className="grid h-6 w-9 shrink-0 place-items-center">
                  {regionFlags[region] ? <CountryFlag code={regionFlags[region]} /> : <Globe2 size={25} className="text-[#007989]" aria-hidden="true" />}
                </span>
                {region}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
