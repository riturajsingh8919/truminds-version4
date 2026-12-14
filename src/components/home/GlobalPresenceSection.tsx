import {
  ArrowUpRight,
  Globe2,
  Layers3,
  Network,
  UsersRound,
} from "lucide-react";
import { WorldPresenceMap } from "@/components/home/WorldPresenceMap";
import { section, shell, title } from "@/lib/site-styles";

const capabilities = [
  {
    icon: Globe2,
    title: "Global Expertise",
    description:
      "Delivering clinical research expertise across international markets and diverse study environments.",
  },
  {
    icon: Layers3,
    title: "End-to-End Support",
    description:
      "Supporting every phase of clinical development, from Phase I through Phase IV.",
  },
  {
    icon: UsersRound,
    title: "Connected Teams",
    description:
      "Bringing together experienced clinical and specialized professionals across our global locations to deliver seamless research support.",
  },
  {
    icon: Network,
    title: "Flexible Delivery",
    description:
      "Providing tailored full-service CRO and FSP solutions to meet evolving project needs.",
  },
];

export function GlobalPresenceSection() {
  return (
    <section
      id="global-presence"
      aria-labelledby="global-presence-title"
      className={`${section} copy-on-light relative overflow-hidden border-t border-[#e5eef0] bg-white`}
    >
      <div
        className={`${shell} relative grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-12 xl:gap-18`}
      >
        <div className="relative z-10">
          <h2 id="global-presence-title" className={`${title} text-balance`}>
            A Global Presence.{" "}
            <span className="text-[#0068a5]">One Connected Team</span>
          </h2>
          <p className="mt-6 max-w-145 text-lg leading-[1.65] text-[#526d7d]">
            Bringing together global expertise, experienced teams, and advanced
            technology to deliver seamless clinical research solutions across
            international markets.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5">
            {capabilities.map((capability) => {
              const Icon = capability.icon;
              return (
                <div
                  key={capability.title}
                  className="group relative min-h-49 overflow-hidden rounded-3xl border border-[#dce9ed] bg-[#f3f8f9] p-6 transition-[transform,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5 hover:border-[#b8d9e2] hover:bg-white hover:shadow-[0_20px_45px_rgba(14,57,78,.10)] motion-reduce:transition-none"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid size-11 place-items-center rounded-2xl border border-[#d1e8ed] bg-white text-[#0068a5] transition-colors duration-500 group-hover:bg-[#0068a5] group-hover:text-white">
                      <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      size={17}
                      className="text-[#90b9c5] transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-[-.035em] text-[#0b2c40]">
                    {capability.title}
                  </h3>
                  <p className="mt-2 text-lg leading-[1.55] text-[#5a7484]">
                    {capability.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div
          id="markets-we-serve"
          className="relative isolate mx-auto w-full scroll-mt-28 lg:mx-0 lg:justify-self-end"
        >
          <WorldPresenceMap />
        </div>
      </div>
    </section>
  );
}
