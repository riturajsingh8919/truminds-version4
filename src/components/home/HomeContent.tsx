import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Cpu,
  FileCheck2,
  Globe2,
} from "lucide-react";
import { AnimatedPillLink } from "@/components/common/AnimatedPillLink";
import { ConnectedDataImage } from "@/components/home/ConnectedDataImage";
import { AiServicesCarousel } from "@/components/home/AiServicesCarousel";
import { NonProfitVisual } from "@/components/home/NonProfitVisual";
import { ServiceCard } from "@/components/home/ServiceCard";
import { TherapeuticAreaCard } from "@/components/home/TherapeuticAreaCard";
import { givingBackAreas } from "@/lib/giving-back";
import { serviceDirectory } from "@/lib/services";
import { therapeuticAreas } from "@/lib/therapeutic-areas";
import { lede, section, shell, textLink, title } from "@/lib/site-styles";

const heroStats = [
  { value: "25+", label: "Years of Experience" },
  { value: "Phase I–IV", label: "Clinical Development" },
  { value: "Global", label: "Delivery Capabilities" },
];

const heroMarkets = [
  "Pharmaceutical",
  "Biotechnology",
  "Medical Devices",
  "Diagnostics",
  "Digital Health",
];
const resourceCards = [
  {
    title: "Insights",
    description: "Expert perspectives and industry trends in clinical research.",
    image: "/images/resources/blog-rbqm.jpg",
    imageAlt: "Clinical research dashboard with charts and metrics",
    href: "/resources/insights",
  },
  {
    title: "Case Studies",
    description: "Practical examples of how clinical teams address study challenges.",
    image: "/blog-1.jpg",
    imageAlt: "Clinical team reviewing information together",
    href: "/resources/case-studies",
  },
  {
    title: "White Papers",
    description: "In-depth guides and best practices for clinical development.",
    image: "/pageHeader/resources.jpg",
    imageAlt: "Healthcare professional carrying research documents",
    href: "/resources/white-papers",
  },
  {
    title: "News & Events",
    description: "Company updates, announcements, and clinical research events.",
    image: "/images/career/career-team.jpg",
    imageAlt: "Colleagues attending a presentation in a meeting room",
    href: "/resources#news-and-events",
  },
];

function TextLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link className={textLink} href={href}>
      {children}
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  );
}

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="home-hero relative isolate flex flex-col overflow-hidden bg-[#073344] text-white"
    >
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <Image
          src="/images/hero/modern-molecular-poster.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-[60%_center] lg:object-center"
        />
        <video
          className="absolute inset-0 h-full w-full object-cover object-[60%_center] lg:object-center motion-reduce:hidden"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero/modern-molecular-poster.jpg"
          aria-hidden="true"
        >
          <source src="/videos/main-hero.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,31,45,.78)_0%,rgba(4,31,45,.68)_38%,rgba(4,31,45,.30)_60%,transparent_82%)] max-md:bg-[linear-gradient(90deg,rgba(4,31,45,.76),rgba(4,31,45,.58))]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-linear-to-t from-[#073344]/60 to-transparent" />
      <div
        className={`${shell} home-hero-content relative z-10 flex items-center py-14 sm:py-20 lg:flex-1 lg:py-8`}
      >
        <div className="w-full min-w-0 max-w-235">
          <h1
            id="home-title"
            className="home-hero-heading text-[34px] leading-[1.08] font-semibold tracking-[-.028em] text-balance text-white text-shadow-[0_2px_20px_rgba(4,31,45,.16)] sm:text-5xl xl:text-[56px] 2xl:text-[64px]"
          >
            Your Clinical CRO &amp; AI Partner for End-to-End Solutions
          </h1>
          <ul aria-label="Markets served" className="mt-5 flex max-w-210 flex-wrap gap-x-3 gap-y-1 text-lg font-semibold leading-snug text-[#b0f0eb]">
            {heroMarkets.map((market, index) => (
              <li key={market} className="flex items-center gap-3">
                {index > 0 && <span aria-hidden="true" className="text-white/65">|</span>}
                {market}
              </li>
            ))}
          </ul>
          <p className="home-hero-description mt-4 max-w-178 text-lg leading-[1.6] text-white">
            We provide integrated CRO, FSP, and AI-powered technology solutions to
            support clinical development and improve outcomes at every stage.
          </p>
          <div className="home-hero-actions mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
            <AnimatedPillLink
              href="/#services"
              label="Explore Our Services"
              variant="light"
              size="large"
            />
            <AnimatedPillLink
              href="/#contact"
              label="Talk to Our Experts"
              variant="dark"
              size="large"
            />
          </div>
        </div>
      </div>
      <div className="home-hero-stats relative z-10 border-t border-white/20 bg-[#063043]/80 backdrop-blur-md">
        <ul
          className={`${shell} grid py-2 md:grid-cols-3 md:py-3 xl:py-4`}
          aria-label="TruMinds Clinical highlights"
        >
          {heroStats.map((stat) => (
            <li
              className="flex min-h-12 flex-wrap items-baseline content-center gap-x-2 gap-y-1 border-b border-white/20 py-2 last:border-b-0 md:border-r md:border-b-0 md:px-4 md:first:pl-0 md:last:border-r-0 xl:px-8"
              key={stat.label}
            >
              <span className="whitespace-nowrap text-lg sm:text-xl lg:text-2xl 2xl:text-3xl leading-tight font-semibold tracking-[-.035em] text-white">
                {stat.value}
              </span>
              <span className="text-lg font-medium text-[#e0f0f2]">
                {stat.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AboutSection() {
  const proof = [
    {
      value: "6 / 10",
      label: "Top Pharmaceutical Companies Served",
      icon: Building2,
    },
    {
      value: "100+",
      label: "NDA/BLA Submissions – Combined Team Experience",
      icon: FileCheck2,
    },
    {
      value: "Global Reach",
      label: "USA, UK, Europe, Canada & India",
      icon: Globe2,
    },
    {
      value: "CRO + AI-Powered Solutions",
      label: "Integrated Clinical Research, Technology & AI Innovation",
      icon: Cpu,
    },
  ];

  return (
    <section
      id="about-us"
      aria-labelledby="about-title"
      className="copy-on-light bg-white py-12 md:py-16 xl:py-18"
    >
      <div className={shell}>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,.88fr)] xl:gap-16">
          <div className="relative">
            <h2
              id="about-title"
              className="text-4xl md:text-5xl xl:text-6xl leading-[1.12] font-semibold tracking-tight text-[#0a2038]"
            >
              Experience that moves{" "}
              <span className="text-[#0068a5]">research forward.</span>
            </h2>
            <div className="mt-7 max-w-150 space-y-4 text-lg font-medium leading-[1.65]">
              <p>
                We bring together clinical expertise, artificial intelligence,
                and innovative technology to simplify clinical research,
                streamline workflows, and accelerate clinical development.
              </p>
              <p>
                TruMinds is a trusted global provider of Clinical Research
                Organization (CRO), Functional Service Provider (FSP), Clinical
                Staffing and AI solutions for pharmaceutical, biotechnology,
                medical device, and diagnostics organizations. Supporting
                clinical development from Phase I through Phase IV, we deliver
                scalable, high-quality solutions tailored to each client&apos;s
                unique needs.
              </p>
            </div>
            <div className="mt-6">
              <AnimatedPillLink
                href="/about-us"
                label="Learn More"
                variant="dark"
                size="large"
              />
            </div>
          </div>
          <div className="mx-auto w-full min-w-0 max-w-105 lg:mx-0 lg:max-w-120 lg:justify-self-end">
            <ConnectedDataImage />
          </div>
        </div>
        <ul
          aria-label="TruMinds Clinical at a glance"
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 xl:gap-5"
        >
          {proof.map(({ value, label, icon: Icon }, index) => {
            const featured = index === 0;

            return (
              <li
                key={label}
                className={`group flex min-w-0 flex-col rounded-2xl border bg-linear-to-br p-5 transition-[border-color,box-shadow,translate] duration-300 ease-out hover:border-[#79bfca] hover:shadow-[0_8px_24px_rgba(9,45,69,.08)] motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none xl:p-6 ${featured ? "border-[#12465d] from-[#092d45] to-[#10465d] text-white" : "border-[#d4e5e9] from-white to-[#edf7f8] text-[#0068a5]"}`}
              >
                <div
                  aria-hidden="true"
                  className="mb-4 flex items-center justify-between gap-4"
                >
                  <span
                    className={`grid size-11 place-items-center rounded-xl border ${featured ? "border-white/20 bg-white/10 text-[#a7ece8]" : "border-[#cce5ea] bg-[#e6f3f5]"}`}
                  >
                    <Icon size={23} strokeWidth={1.7} />
                  </span>
                  <span
                    className={`h-0.5 w-6 rounded-full transition-colors duration-300 motion-reduce:transition-none ${featured ? "bg-[#7edbd7] group-hover:bg-white" : "bg-[#9bcbd4] group-hover:bg-[#0068a5]"}`}
                  />
                </div>
                <strong className="text-2xl font-semibold leading-tight tracking-tight xl:text-[28px]">
                  {value}
                </strong>
                <span
                  className={`mt-2.5 text-lg font-medium leading-snug ${featured ? "text-[#e2f1f4]" : "text-black"}`}
                >
                  {label}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

const photoCardGrid = "grid gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6";

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="bg-[#08253d] py-16 md:py-18 xl:py-20"
    >
      <div className={shell}>
        <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <h2 id="services-title" className={`${title} text-white`}>
              Our Services
            </h2>
          </div>
          <p className="max-w-142 text-lg leading-relaxed text-[#b8c9d7]">
            Comprehensive CRO, FSP, Clinical Staffing, Validation, Compliance and
            AI-powered technology solutions to support every stage of clinical
            development.
          </p>
        </div>
        <div className={photoCardGrid}>
          {serviceDirectory.map((service) => (
            <ServiceCard
              title={service.title}
              description={service.description}
              hoverDescription={service.hoverDescription}
              image={service.image}
              alt={service.imageAlt}
              imagePosition={service.imagePosition}
              href={`/services/${service.slug}`}
              key={service.slug}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function PlatformSection() {
  return (
    <section
      id="truform"
      aria-labelledby="platform-title"
      className={`${section} overflow-hidden bg-[#08253d] text-white`}
    >
      <div className={shell}>
        <div className="mx-auto max-w-275 text-center">
          <h2
            id="platform-title"
            className="text-3xl leading-[1.08] font-semibold tracking-[-.035em] text-balance sm:text-4xl lg:text-5xl xl:text-6xl"
          >
            Our Products:{" "}
            <span className="text-[#6addd8]">One Connected Clinical Ecosystem</span>
          </h2>
          <p className="mx-auto mt-6 max-w-200 text-lg leading-relaxed text-[#d3e4ee]">
            TruForm is our AI-powered, integrated clinical technology platform,
            bringing together ten connected modules to support the entire clinical
            trial lifecycle from study setup and data collection to analysis,
            reporting, and document management.
          </p>
        </div>
        <AiServicesCarousel />
      </div>
    </section>
  );
}

export function TherapeuticSection() {
  return (
    <section
      id="therapeutic-areas"
      aria-labelledby="areas-title"
      className={`${section} bg-[#f2f8f9]`}
    >
      <div className={shell}>
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <h2 id="areas-title" className={title}>
              Focused expertise
              <br />
              <span className="text-[#0068a5]">across therapeutic areas.</span>
            </h2>
          </div>
          <p className="max-w-110 text-lg leading-relaxed text-[#38546a]">
            Each condition calls for its own questions, endpoints and ways of
            working. Our teams shape the research around those needs.
          </p>
        </div>
        <div className="grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
          {therapeuticAreas.map((area) => (
            <div className="relative min-w-0 hover:z-20" key={area.title}>
              <TherapeuticAreaCard
                title={area.title}
                description={area.detail}
                image={area.image}
                imagePosition={area.imagePosition}
                href={`/therapeutic-areas/${area.slug}`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GivingBackSection() {
  return (
    <section
      id="giving-back"
      aria-labelledby="giving-title"
      className={`${section} bg-[#f2f8f9]`}
    >
      <div className={shell}>
        <div className="mb-8 md:mb-10">
          <h2 id="giving-title" className={`${title} text-balance`}>
            Giving Back to Our Communities
          </h2>
          <p className="mt-5 max-w-235 text-lg leading-relaxed text-[#38546a]">
            We believe in making a meaningful difference through community
            engagement, volunteerism, and support for organizations that create
            positive change.
          </p>
        </div>
        <nav aria-label="Giving back initiatives" className={photoCardGrid}>
          {givingBackAreas.map(({ slug, title, homeDescription, homePhoto }) => (
            <Link
              key={slug}
              href={`/giving-back/${slug}`}
              aria-labelledby={`home-giving-${slug}`}
              className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#d5e5e9] bg-white transition-[border-color,box-shadow] duration-300 hover:border-[#83bac9] hover:shadow-[0_10px_26px_rgba(8,37,61,.08)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0068a5] motion-reduce:transition-none"
            >
              <div className="relative aspect-video shrink-0 overflow-hidden bg-[#e8f1f4]">
                <Image
                  src={homePhoto.src}
                  alt={homePhoto.alt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  className="object-cover"
                  style={{ objectPosition: homePhoto.position }}
                />
              </div>
              <div className="flex grow flex-col border-t border-[#dce8ec] p-5 xl:p-6">
                <h3 id={`home-giving-${slug}`} className="text-xl leading-tight font-semibold tracking-tight text-[#0a2038] xl:text-2xl">
                  {title}
                </h3>
                <p className="mt-3 text-lg leading-snug text-[#4b6474]">{homeDescription}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-lg font-semibold text-[#0068a5]">
                  Learn More
                  <ArrowRight size={19} className="shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </nav>
        <div className="mt-7">
          <TextLink href="/giving-back">Explore Giving Back</TextLink>
        </div>
      </div>
    </section>
  );
}

export function PurposeSection() {
  return (
    <section
      id="non-profit"
      aria-labelledby="purpose-title"
      className={`${section} copy-on-light bg-gray-100`}
    >
      <div className={shell}>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8 xl:gap-10">
          <div className="relative">
            <h2 id="purpose-title" className={title}>
              Explore what
              <br />
              <span className="text-[#0068a5]">moves us forward.</span>
            </h2>
            <p className={`${lede} mt-7`}>
              A wider view of impact starts with people and the communities
              around them.
            </p>
            <p className="mt-6 max-w-140 text-lg leading-[1.8] text-[#587084]">
              Our non-profit focus gives the values behind our work a place to
              grow. Learn how people, partnership and access shape the way we
              think about progress beyond clinical research.
            </p>
            <div className="mt-9">
              <TextLink href="/non-profit">
                Explore our non-profit focus
              </TextLink>
            </div>
          </div>
          <NonProfitVisual className="lg:mx-0 lg:justify-self-start" />
        </div>
      </div>
    </section>
  );
}

export function HomeResourcesSection() {
  return (
    <section
      id="insights"
      aria-labelledby="home-resources-title"
      className={`${section} bg-[#08253d] text-white`}
    >
      <div className={shell}>
        <div className="mb-8 md:mb-10">
          <h2 id="home-resources-title" className={`${title} text-white`}>
            Explore Our <span className="text-[#6addd8]">Resources</span>
          </h2>
          <p className="mt-5 max-w-265 text-lg leading-relaxed text-[#d3e4ee]">
            Access expert insights, practical case studies, in-depth white
            papers, and news and events from TruMinds Clinical.
          </p>
        </div>
        <nav aria-label="Explore resource categories" className={photoCardGrid}>
          {resourceCards.map((card) => (
            <ServiceCard
              key={card.href}
              title={card.title}
              description={card.description}
              hoverDescription={card.description}
              image={card.image}
              alt={card.imageAlt}
              imagePosition="center"
              href={card.href}
              landscape
            />
          ))}
        </nav>
      </div>
    </section>
  );
}
