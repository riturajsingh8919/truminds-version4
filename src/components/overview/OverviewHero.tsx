import { InnerPageHero } from "@/components/layout/InnerPageHero";
import { SectionNavigation } from "@/components/layout/SectionNavigation";
import { headerNavigation } from "@/data/header-navigation";

type OverviewHeroProps = {
  pagePath: string;
  hero: { title: string; description: string };
};

export function OverviewHero({ hero, pagePath }: OverviewHeroProps) {
  const links = headerNavigation.find(item => item.href === pagePath)?.children;
  return (
    <>
      <InnerPageHero titleId="overview-page-title" title={hero.title} description={hero.description} pagePath={pagePath} />
      {links && <SectionNavigation label={`Explore ${hero.title}`} links={links} layout={pagePath === "/therapeutic-areas" ? "grid" : "default"} />}
    </>
  );
}
