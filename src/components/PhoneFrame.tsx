import type { ReactNode } from "react";

/**
 * A dark, physical-looking phone shell used for every app screenshot.
 * Screenshots are portrait 9:16, so the frame keeps them edge to edge.
 */
export default function PhoneFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-[2.6rem] border border-white/15 bg-[#0b0709] p-[7px] phone-shadow ${className}`}
    >
      {/* Side buttons */}
      <span
        aria-hidden="true"
        className="absolute -left-[2px] top-24 h-12 w-[3px] rounded-full bg-white/20"
      />
      <span
        aria-hidden="true"
        className="absolute -right-[2px] top-32 h-16 w-[3px] rounded-full bg-white/20"
      />
      <div className="relative overflow-hidden rounded-[2.15rem] bg-black">
        {/* Status bar highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 bg-gradient-to-b from-black/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-2 z-20 h-[5px] w-16 -translate-x-1/2 rounded-full bg-black/80"
        />
        {children}
      </div>
    </div>
  );
}
