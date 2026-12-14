import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutDetailPage, type AboutSlug } from "@/components/about/AboutDetailPage";
import aboutNavigation from "@/data/about-navigation.json";
import content from "@/data/about-us.json";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

function isAboutSlug(slug: string): slug is AboutSlug {
  return Object.hasOwn(content.pages, slug);
}

export function generateStaticParams() {
  return aboutNavigation.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isAboutSlug(slug)) notFound();
  const label = aboutNavigation.find(item => item.slug === slug)?.label;
  return { title: `${label} | TruMinds Clinical`, description: content.pages[slug].description };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!isAboutSlug(slug)) notFound();
  return <AboutDetailPage slug={slug} />;
}
