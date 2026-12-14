import { InnerPageHero } from "@/components/layout/InnerPageHero";
import { givingBackCopy } from "@/lib/giving-back";

type GivingBackHeroProps = {
  pagePath: string;
  title: string;
  highlight?: string;
  description: string;
  inner?: boolean;
};

export function GivingBackHero({ title, highlight, description, pagePath, inner = false }: GivingBackHeroProps) {
  return (
    <InnerPageHero titleId="giving-page-title" title={title} highlight={highlight} breadcrumbLabel={inner ? title : givingBackCopy.givingBackLabel} description={description} pagePath={pagePath} ancestors={inner ? [{ label: givingBackCopy.givingBackLabel, href: "/giving-back" }] : []} />
  );
}
