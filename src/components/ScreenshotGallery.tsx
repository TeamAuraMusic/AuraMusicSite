"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PhoneFrame from "./PhoneFrame";

export interface Screenshot {
  src: string;
  title: string;
  note: string;
}

export default function ScreenshotGallery({ shots }: { shots: Screenshot[] }) {
  const [index, setIndex] = useState(0);
  const shot = shots[index];
  const pad = (value: number) => String(value).padStart(2, "0");

  const go = (direction: number) =>
    setIndex((current) => (current + direction + shots.length) % shots.length);

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-20">
      <div className="relative mx-auto w-full max-w-[420px]">
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-aura opacity-25 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line sm:h-[400px] sm:w-[400px]"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line/60 sm:h-[460px] sm:w-[460px]"
        />

        <span className="glass absolute left-0 top-8 z-20 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:-left-4">
          {pad(index + 1)} / {pad(shots.length)}
        </span>

        <PhoneFrame className="relative z-10 mx-auto w-[248px] sm:w-[288px]">
          <div key={shot.src} className="animate-fade-up">
            <Image
              src={shot.src}
              alt={`AuraMusic ${shot.title} screen`}
              width={720}
              height={1280}
              sizes="(max-width: 640px) 248px, 288px"
              className="h-auto w-full"
            />
          </div>
        </PhoneFrame>

        <div className="glass absolute -bottom-5 right-2 z-20 flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-medium text-muted sm:right-0">
          <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
          Real app, real screens
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-ember">
            Screen {pad(index + 1)}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous screen"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next screen"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-foreground"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div key={shot.title} aria-live="polite" className="animate-fade-up">
          <h3 className="mt-3 font-display text-5xl leading-none tracking-tight sm:text-6xl">
            {shot.title}
          </h3>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            {shot.note}
          </p>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {shots.map((item, itemIndex) => {
            const active = itemIndex === index;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => setIndex(itemIndex)}
                aria-pressed={active}
                className={`group flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition-all ${
                  active
                    ? "border-transparent bg-aura text-white shadow-lg shadow-ember/20"
                    : "border-line bg-surface/40 text-muted hover:border-line-strong hover:text-foreground"
                }`}
              >
                <span
                  className={`font-mono text-[10px] tracking-wider ${
                    active ? "text-white/70" : "text-ember"
                  }`}
                >
                  {pad(itemIndex + 1)}
                </span>
                {item.title}
              </button>
            );
          })}
        </div>

        <p className="mt-4 text-xs text-muted">
          Tap a screen to preview it. All seven are from the current build.
        </p>
      </div>
    </div>
  );
}
