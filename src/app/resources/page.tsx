import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  InteriorContact,
  InteriorHero,
} from "@/components/layout/InteriorPage";
import { ResourceNavigation } from "@/components/resources/ResourceNavigation";
import { resourceCategories, resourceContent } from "@/lib/resources";
import { bodyCopy, shell, title } from "@/lib/site-styles";

export const metadata: Metadata = {
  title: "Resources & Insights | TruMinds Clinical",
  description:
    "Perspectives on clinical data, study delivery and technology from TruMinds Clinical.",
};

const topics = resourceContent.legacyInsights;
const newsAndEvents = resourceCategories.filter(({ slug }) => slug === "news" || slug === "events");

export default function ResourcesPage() {
  return (
    <>
      <InteriorHero
        pagePath="/resources"
        label="Resources"
        title={resourceContent.hub.title}
        description={resourceContent.hub.description}
      />
      <ResourceNavigation />
      <section id="news-and-events" aria-labelledby="news-and-events-title" className="scroll-mt-28 border-b border-[#dce9ed] bg-[#f2f8f9] py-10 md:py-14">
        <div className={shell}>
          <h2 id="news-and-events-title" className={title}>News &amp; Events</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {newsAndEvents.map((category) => (
              <Link
                key={category.slug}
                href={`/resources/${category.slug}`}
                className="rounded-2xl border border-[#d5e5e9] bg-white p-5 transition-colors hover:border-[#7db8c7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0068a5] sm:p-6"
              >
                <h3 className="flex items-center justify-between gap-3 text-2xl font-semibold text-[#0a2038]">
                  {category.title}<ArrowRight size={20} className="shrink-0 text-[#0068a5]" aria-hidden="true" />
                </h3>
                <p className="mt-2 text-lg leading-relaxed text-[#38546a]">{category.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <div id="insights">
        {topics.map((topic, index) => (
          <article
            className={`copy-on-light scroll-mt-28 py-20 md:py-28 ${index % 2 ? "bg-[#f2f8f9]" : "bg-white"}`}
            id={topic.id}
            key={topic.id}
          >
            <div
              className={`${shell} grid items-start gap-10 md:grid-cols-[.85fr_1.15fr] md:gap-16`}
            >
              <div className="relative aspect-[1.18] overflow-hidden">
                <Image
                  src={topic.image}
                  alt={topic.alt}
                  fill
                  sizes="(max-width: 800px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl xl:text-5xl leading-[1.1] font-semibold tracking-tight text-[#0a2940]">
                  {topic.title}
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-[#294b5d]">
                  {topic.intro}
                </p>
                {topic.paragraphs.map((paragraph) => (
                  <p className={`${bodyCopy} mt-5`} key={paragraph}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
      <InteriorContact />
    </>
  );
}
