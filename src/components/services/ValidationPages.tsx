import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { AnimatedPillLink } from "@/components/common/AnimatedPillLink";
import { InnerPageHero } from "@/components/layout/InnerPageHero";
import { SectionNavigation } from "@/components/layout/SectionNavigation";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { getPageHeaderImage } from "@/data/page-header-images";
import { serviceNavigation, servicePageCopy } from "@/lib/services";
import {
  validationCapabilities,
  validationCapabilityPath,
  type ValidationCapability,
  type ValidationGroup,
} from "@/lib/validation-compliance";
import { bodyCopy, section, shell, title } from "@/lib/site-styles";

const servicesCrumb = { label: "Services", href: "/services" };
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00818d]";

function CapabilityCards({ capabilities }: { capabilities: ValidationCapability[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:gap-4">
      {capabilities.map((capability) => (
        <li className="min-w-0" key={capability.slug}>
          <Link
            prefetch={false}
            href={validationCapabilityPath(capability)}
            className={`flex h-full flex-col rounded-2xl border border-[#d6e7eb] bg-white p-5 transition-[border-color,box-shadow,translate] duration-200 hover:border-[#87c6cd] hover:shadow-[0_10px_25px_rgba(9,42,65,.07)] motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none sm:p-6 ${focus}`}
          >
            <span className="mb-5 flex items-center justify-between gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-[#e8f5f6] text-[#007885]">
                <ServiceIcon name={capability.icon} size={24} />
              </span>
              <ArrowUpRight size={20} className="shrink-0 text-[#0068a5]" aria-hidden="true" />
            </span>
            <h3 className="text-xl font-semibold leading-tight tracking-tight text-[#0a293d] sm:text-2xl">
              {capability.title}
            </h3>
            <p className="mt-2.5 text-lg leading-relaxed text-[#3d5a6c]">{capability.summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function ServiceContact({ title, description }: { title: string; description: string }) {
  return (
    <div className="mt-10 flex flex-col gap-6 rounded-3xl bg-[#08283f] p-6 text-white sm:p-8 md:flex-row md:items-center md:justify-between xl:mt-14 xl:p-10">
      <div>
        <h2 className="text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
          {title}
        </h2>
        <p className="mt-3 max-w-180 text-lg leading-relaxed text-[#dcecf2]">
          {description}
        </p>
      </div>
      <div className="shrink-0">
        <AnimatedPillLink href="#contact" label="Talk to our team" variant="light" size="large" />
      </div>
    </div>
  );
}

export function ValidationOverviewPage({ group }: { group: ValidationGroup }) {
  const photo = getPageHeaderImage(group.imagePath);
  const capabilities = validationCapabilities.filter((item) => item.group === group.id);
  const path = `/services/${group.id}`;

  return (
    <>
      <InnerPageHero
        titleId="service-category-title"
        title={group.title}
        highlight="Services"
        breadcrumbLabel={group.title}
        description={group.description}
        photo={photo}
        ancestors={[servicesCrumb]}
      />
      <SectionNavigation label={servicePageCopy.serviceNavigationLabel} links={serviceNavigation} current={path} />

      <section aria-labelledby="service-introduction" className="bg-white py-12 md:py-16">
        <div className={`${shell} grid gap-4 md:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] md:items-center md:gap-14`}>
          <h2 id="service-introduction" className={title}>{group.introTitle}</h2>
          <p className={`max-w-175 ${bodyCopy}`}>{group.intro}</p>
        </div>
      </section>

      <section aria-labelledby="category-capabilities" className={`${section} border-y border-[#dcebee] bg-[#f3f8f9]`}>
        <div className={shell}>
          <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,.72fr)_minmax(0,1.28fr)] lg:gap-7">
            <div className="overflow-hidden rounded-3xl border border-[#193e56] bg-[#08283f] text-white lg:sticky lg:top-28">
              <Image
                src={photo.src}
                alt=""
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 1023px) 100vw, 37vw"
                className="block h-auto w-full"
              />
              <div className="border-t-2 border-[#29b0b2] p-6 sm:p-8">
                <ServiceIcon name={group.icon} size={30} className="mb-4 text-[#79dfd9]" />
                <h2 id="category-capabilities" className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  {group.capabilitiesTitle}
                </h2>
                <p className="mt-3 max-w-125 text-lg leading-relaxed text-[#dcecf2]">{group.capabilitiesDescription}</p>
              </div>
            </div>
            <CapabilityCards capabilities={capabilities} />
          </div>
          <ServiceContact title={`Talk with us about ${group.title.toLowerCase()}`} description={group.contactDescription} />
        </div>
      </section>
    </>
  );
}

export function ValidationDetailPage({ group, service }: { group: ValidationGroup; service: ValidationCapability }) {
  const siblings = validationCapabilities.filter((item) => item.group === group.id);

  return (
    <>
      <InnerPageHero
        titleId="validation-capability-title"
        title={service.title}
        description={service.summary}
        pagePath={group.imagePath}
        ancestors={[servicesCrumb, { label: group.title, href: `/services/${group.id}` }]}
      />
      <SectionNavigation
        label={group.pageTitle}
        links={siblings.map((item) => ({ label: item.title, href: validationCapabilityPath(item) }))}
        current={validationCapabilityPath(service)}
      />

      <section aria-labelledby="capability-overview-title" className={`${section} bg-white`}>
        <div className={`${shell} grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] lg:gap-16`}>
          <div>
            <span className="mb-4 block text-lg font-semibold text-[#007885]">{group.pageTitle}</span>
            <h2 id="capability-overview-title" className={title}>{service.heading}</h2>
            <p className={`mt-5 max-w-170 ${bodyCopy}`}>{service.introduction}</p>
          </div>
          <aside className="rounded-2xl border border-[#d1e6ea] bg-[#eef7f8] p-6 sm:p-8">
            <ServiceIcon name={service.icon} size={32} className="mb-5 text-[#007885]" />
            <h3 className="text-2xl font-semibold leading-tight tracking-tight text-[#0a293d]">When this helps</h3>
            <p className={`mt-3 ${bodyCopy}`}>{service.scenario}</p>
          </aside>
        </div>
      </section>

      <section aria-labelledby="capability-scope-title" className={`${section} border-y border-[#dcebee] bg-[#f3f8f9]`}>
        <div className={shell}>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] lg:gap-16">
            <div>
              <h2 id="capability-scope-title" className={title}>How we support your team</h2>
              <ol className="mt-6 divide-y divide-[#d4e6eb] border-y border-[#d4e6eb]">
                {service.workstreams.map((item, index) => (
                  <li key={item.title} className="flex gap-4 py-5 sm:gap-5 sm:py-6">
                    <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-[#dfeff2] text-lg font-semibold text-[#006779]">{index + 1}</span>
                    <div className="min-w-0">
                      <h3 className="text-xl font-semibold leading-snug text-[#0a293d] sm:text-2xl">{item.title}</h3>
                      <p className={`mt-2 ${bodyCopy}`}>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-3xl border border-[#d6e7eb] bg-white p-6 sm:p-8 lg:sticky lg:top-28">
              <h3 className="text-2xl font-semibold tracking-tight text-[#0a293d] sm:text-3xl">Typical deliverables</h3>
              <ul className="mt-5 divide-y divide-[#deeaee]">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 py-3 text-lg leading-snug text-[#214459]">
                    <Check size={19} className="mt-0.5 shrink-0 text-[#007885]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {service.references && (
                <div className="mt-5 border-t border-[#deeaee] pt-5">
                  <h4 className="text-lg font-semibold text-[#0a293d]">Guidance and references</h4>
                  <ul className="mt-2.5 space-y-2.5">
                    {service.references.map((reference) => (
                      <li key={reference.href}>
                        <a href={reference.href} className={`inline-flex items-start gap-2 text-[#0068a5] underline decoration-[#a6cbd8] underline-offset-4 hover:decoration-current ${focus}`}>
                          {reference.label}<ArrowUpRight size={17} className="mt-1 shrink-0" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
          <ServiceContact title="Discuss your project with us" description={group.contactDescription} />
        </div>
      </section>
    </>
  );
}
