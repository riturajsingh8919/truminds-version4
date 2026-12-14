import Image from "next/image";
import { Building2, Dna, HeartPulse, Microscope, Pill, ScanLine } from "lucide-react";
import { InnerPageHero } from "@/components/layout/InnerPageHero";
import { SectionNavigation } from "@/components/layout/SectionNavigation";
import { LeadershipBiography } from "@/components/leadership/LeadershipBiography";
import aboutNavigation from "@/data/about-navigation.json";
import content from "@/data/about-us.json";
import { leadership } from "@/data/leadership";
import { bodyCopy, section, shell, title } from "@/lib/site-styles";

export type AboutSlug = keyof typeof content.pages;

function Story() {
  return (
    <section aria-label="The TruMinds story" className={`${section} copy-on-light`}>
      <div className={`${shell} grid items-start gap-8 lg:grid-cols-[minmax(0,.78fr)_minmax(0,1fr)] lg:gap-16`}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#e6f0f2] lg:sticky lg:top-28">
          <Image src="/pageHeader/truminds-ai.jpg" alt="Researchers reviewing brain imaging together" fill sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover" />
        </div>
        <div className="divide-y divide-[#d7e7eb] border-y border-[#d7e7eb]">
          {content.pages["our-story"].sections.map(part => (
            <article key={part.label} className="py-6 sm:py-8">
              <span className="text-lg font-semibold text-[#007989]">{part.label}</span>
              <h2 className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-[#0a293d] sm:text-3xl">{part.title}</h2>
              <p className={`mt-3 ${bodyCopy}`}>{part.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const sectorIcons = { pharma: Pill, biotech: Dna, devices: HeartPulse, diagnostics: ScanLine, cro: Microscope };

function Markets() {
  return (
    <section aria-label="Life sciences sectors" className={`${section} copy-on-light bg-[#eef7f8]`}>
      <div className={`${shell} grid gap-5 md:grid-cols-2 xl:grid-cols-6`}>
        {content.pages["markets-we-serve"].sectors.map((sector, index) => {
          const Icon = sectorIcons[sector.icon as keyof typeof sectorIcons] ?? Building2;
          return (
            <article key={sector.title} className={`flex min-w-0 flex-col rounded-2xl border border-[#d1e5ea] bg-white p-6 sm:p-8 ${index < 2 ? "xl:col-span-3" : "xl:col-span-2"}`}>
              <span className="mb-5 grid size-13 place-items-center rounded-xl bg-[#e9f5f6] text-[#007989]"><Icon size={27} aria-hidden="true" /></span>
              <h2 className="text-2xl font-semibold leading-tight tracking-tight text-[#0a293d]">{sector.title}</h2>
              <p className={`mt-3 mb-5 ${bodyCopy}`}>{sector.description}</p>
              <div className="mt-auto border-t border-[#d7e7eb] pt-4">
                <h3 className="text-lg font-semibold text-[#006879]">{sector.focus}</h3>
                <p className={`mt-2 ${bodyCopy}`}>{sector.example}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Approach() {
  const { steps, models, reviewExample } = content.pages["our-approach"];
  return (
    <section aria-labelledby="approach-steps" className={section}>
      <div className={`${shell} grid items-start gap-9 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:gap-16`}>
        <div className="copy-on-light">
          <h2 id="approach-steps" className={title}>How an engagement takes shape</h2>
          <ol className="mt-6 space-y-6 border-l-2 border-[#b8dde1] pl-5 sm:pl-7">
            {steps.map((step, index) => (
              <li key={step.title} className="border-b border-[#dce9ed] pb-5 last:border-0">
                <h3 className="text-2xl font-semibold leading-tight text-[#0a293d]"><span className="mr-2 text-[#007989]">{index + 1}.</span>{step.title}</h3>
                <p className={`mt-3 ${bodyCopy}`}>{step.text}</p>
              </li>
            ))}
          </ol>
          <section aria-labelledby="approach-review-example" className="mt-7 rounded-2xl border border-[#d1e5ea] bg-[#eef7f8] p-5 sm:p-6">
            <h3 id="approach-review-example" className="text-xl font-semibold text-[#0a293d]">{reviewExample.title}</h3>
            <p className={`mt-3 ${bodyCopy}`}>{reviewExample.text}</p>
          </section>
        </div>
        <aside className="rounded-3xl bg-[#08283e] p-6 text-white sm:p-8">
          <h2 className="text-3xl font-semibold tracking-tight">Ways to work with us</h2>
          <dl className="mt-4 divide-y divide-white/20">
            {models.map(model => (
              <div className="py-4 last:pb-0" key={model.title}>
                <dt className="text-xl font-semibold text-[#9eeae4]">{model.title}</dt>
                <dd className="mt-1 text-lg font-medium leading-relaxed text-[#e3f1f5]">{model.text}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}

function Leadership() {
  return (
    <section aria-labelledby="about-leadership-team" className={`${section} copy-on-light bg-[#f2f8f9]`}>
      <div className={shell}>
        <h2 id="about-leadership-team" className={title}>TruMinds leadership team</h2>
        <p className={`mt-4 max-w-190 ${bodyCopy}`}>{content.pages["our-leadership"].introduction}</p>
        <ul className="mt-8 grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
          {leadership.map(leader => (
            <li key={leader.id} className="min-w-0 rounded-2xl border border-[#d1e5ea] bg-white p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="relative aspect-square w-23 shrink-0 overflow-hidden rounded-xl bg-[#e7f2f4] sm:w-26">
                  <Image src={leader.image} alt={`Portrait of ${leader.name}`} fill sizes="104px" className="object-contain object-top" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold leading-tight text-[#0a293d] sm:text-2xl">{leader.name}</h3>
                  <p className="mt-2 text-lg font-medium leading-snug">{leader.role}</p>
                </div>
              </div>
              <p className={`mt-4 ${bodyCopy}`}>{leader.summary}</p>
              <div className="mt-4 border-t border-[#dce9ed] pt-2">
                <LeadershipBiography leader={leader} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const layouts = { "our-story": Story, "markets-we-serve": Markets, "our-approach": Approach, "our-leadership": Leadership };

export function AboutDetailPage({ slug }: { slug: AboutSlug }) {
  const topic = aboutNavigation.find(item => item.slug === slug)!;
  const page = content.pages[slug];
  const Layout = layouts[slug];
  return (
    <>
      <InnerPageHero
        pagePath={page.photoPage}
        titleId="about-topic-title"
        title={page.title}
        description={page.description}
        breadcrumbLabel={topic.label}
        ancestors={[{ label: "About Us", href: "/about-us" }]}
      />
      <SectionNavigation label="About Us pages" links={aboutNavigation} current={topic.href} layout="grid" />
      <Layout />
    </>
  );
}
