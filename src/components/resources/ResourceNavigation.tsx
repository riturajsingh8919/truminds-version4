import { SectionNavigation } from "@/components/layout/SectionNavigation";
import { resourceCategories, resourceContent } from "@/lib/resources";

export function ResourceNavigation({ current }: { current?: string }) {
  return (
    <SectionNavigation
      label={resourceContent.labels.categoryNavigation}
      current={current ? `/resources/${current}` : undefined}
      links={resourceCategories.map(category => ({ label: category.title, href: `/resources/${category.slug}` }))}
    />
  );
}
