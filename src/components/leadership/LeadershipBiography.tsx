"use client";

import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { leadership } from "@/data/leadership";

type Props = {
  leader: (typeof leadership)[number];
  className?: string;
};

export function LeadershipBiography({ leader, className = "" }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();

    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className={`inline-flex min-h-12 w-fit cursor-pointer items-center gap-2 text-lg font-medium text-[#0068a5] transition-[gap,color] duration-300 hover:gap-3 hover:text-[#004d78] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0068a5] motion-reduce:transition-none ${className}`}
      >
        View biography<span className="sr-only"> of {leader.name}</span>
        <ArrowUpRight size={20} aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => {
          setOpen(false);
          triggerRef.current?.focus();
        }}
        onKeyDown={(event) => event.stopPropagation()}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        className="copy-on-light fixed inset-0 m-auto w-[min(960px,calc(100vw-32px))] max-w-none overflow-hidden rounded-[1.75rem] border border-[#c5dce3] bg-white p-0 text-[#12364a]  backdrop:bg-[#031e31]/70 backdrop:backdrop-blur-[5px]"
      >
        {open && (
          <>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close biography"
              className="absolute top-4 right-4 z-20 grid size-11 cursor-pointer place-items-center rounded-full border border-[#cddfe4] bg-white text-[#1a5268]  transition-[transform,background-color,color] hover:rotate-90 hover:bg-[#0068a5] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0068a5] motion-reduce:transition-none"
            >
              <X size={20} aria-hidden="true" />
            </button>
            <div className="max-h-[calc(100dvh-32px)] overflow-y-auto md:grid md:max-h-[min(780px,calc(100dvh-32px))] md:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)]">
              <div className="bg-[#e8f2f4] p-5 sm:p-7 md:sticky md:top-0 md:self-start md:p-8">
                <div className="relative aspect-square overflow-hidden rounded-[1.2rem] bg-[#d5e8ed] ">
                  <Image
                    src={leader.image}
                    alt={`Portrait of ${leader.name}`}
                    fill
                    sizes="(max-width: 767px) 85vw, 340px"
                    className="object-cover object-top"
                  />
                </div>
                <p className="mt-5 hidden text-lg font-medium tracking-[.08em] text-[#006b78] uppercase md:block">
                  TruMinds leadership
                </p>
              </div>
              <div className="px-6 pt-5 pb-9 sm:px-9 md:px-10 md:pt-16 md:pb-12">
                <span className="text-lg font-medium tracking-[.08em] text-[#006b78] uppercase">
                  Leadership profile
                </span>
                <h3
                  id={titleId}
                  className="mt-3 pr-9 text-3xl md:text-4xl xl:text-[42px] leading-tight font-semibold tracking-[-.035em] text-[#0a2e43]"
                >
                  {leader.name}
                </h3>
                <p className="mt-2 text-lg font-semibold text-[#007f91]">
                  {leader.role}
                </p>
                <div className="mt-6 h-px bg-[#d5e5e9]" aria-hidden="true" />
                <div className="mt-6 space-y-5 text-lg leading-[1.75] text-[#496676]">
                  {leader.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
