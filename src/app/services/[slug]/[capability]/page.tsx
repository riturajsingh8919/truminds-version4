import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ValidationDetailPage } from "@/components/services/ValidationPages";
import { getValidationGroup, validationCapabilities } from "@/lib/validation-compliance";

type Props = { params: Promise<{ slug: string; capability: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return validationCapabilities.map(({ group, slug }) => ({ slug: group, capability: slug }));
}

async function getPage(params: Props["params"]) {
  const { slug, capability } = await params;
  const group = getValidationGroup(slug);
  const service = validationCapabilities.find((item) => item.group === slug && item.slug === capability);
  if (!group || !service) notFound();

  return { group, service };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { group, service } = await getPage(params);

  return {
    title: `${service.title} | ${group.pageTitle} | TruMinds Clinical`,
    description: service.summary,
  };
}

export default async function Page({ params }: Props) {
  const { group, service } = await getPage(params);
  return <ValidationDetailPage group={group} service={service} />;
}
