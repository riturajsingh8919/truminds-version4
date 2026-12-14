import { SectionNavigation } from "@/components/layout/SectionNavigation";
import { Mail } from "lucide-react";
import { InnerPageHero } from "@/components/layout/InnerPageHero";
import { shell } from "@/lib/site-styles";

type PolicySection = {
  heading: string;
  paragraphs: string[];
};

type PolicyPageProps = {
  heading: string;
  path: string;
  intro: string;
  sections: PolicySection[];
};

const related = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Cookie Policy", href: "/cookie-policy" },
];

export function PolicyPage({ heading, path, intro, sections }: PolicyPageProps) {
  return (
    <article className="bg-white text-[#0a2038]">
      <InnerPageHero titleId="policy-page-title" title={heading} description={intro} />

      <SectionNavigation label="Website policies" links={related} current={path} />
      <div className={`${shell} copy-on-light py-16 md:py-22`}>
        <div className="max-w-205 divide-y divide-[#e1ebee]">
          {sections.map((section) => (
            <section key={section.heading} className="py-7 first:pt-0">
              <h2 className="text-xl md:text-2xl font-semibold tracking-[-.035em] text-[#0c3046]">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-lg leading-[1.8] text-[#526d7d]">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
          <section className="py-7">
            <h2 className="text-xl md:text-2xl font-semibold tracking-[-.035em] text-[#0c3046]">
              Questions
            </h2>
            <p className="mt-4 text-lg leading-[1.8] text-[#526d7d]">
              For questions about this page or information you have shared with us,
              contact TruMinds Clinical.
            </p>
            <a
              href="mailto:services@trumindsclinical.com"
              className="mt-5 inline-flex items-center gap-2 text-lg font-medium text-[#0068a5] hover:text-[#003f68]"
            >
              <Mail size={17} aria-hidden="true" />
              services@trumindsclinical.com
            </a>
          </section>
        </div>
      </div>
    </article>
  );
}
