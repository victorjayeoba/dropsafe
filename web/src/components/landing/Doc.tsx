import type { ReactNode } from "react";

export function DocHero({
  tag,
  title,
  children,
}: {
  tag: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col items-start pt-24 pb-16">
      <div className="text-[#F97316] text-[12px] uppercase font-light mb-6 tracking-[1.2px]">
        [ {tag} ]
      </div>
      <h1 className="bg-clip-text text-transparent bg-white text-5xl sm:text-7xl font-semibold tracking-tight max-w-3xl pb-2">
        {title}
      </h1>
      <p className="mt-6 text-base sm:text-lg text-white/80 max-w-2xl">
        {children}
      </p>
    </div>
  );
}

export function DocCard({
  label,
  title,
  children,
}: {
  label?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="p-[1px] rounded-[24px] bg-gradient-to-b from-white/10 via-white/5 to-transparent">
      <div className="h-full bg-[rgba(15,15,15,0.95)] rounded-[23px] p-[24px] shadow-[inset_0px_1px_1px_0px_rgba(255,255,255,0.1),inset_0px_-2px_4px_0px_rgba(0,0,0,0.9)]">
        {label && (
          <span className="inline-flex rounded-[4px] bg-white/5 border border-white/10 px-2 py-1 text-[10px] tracking-[1.2px] uppercase text-[#A3A3A3]">
            {label}
          </span>
        )}
        <h3 className="mt-4 text-[16px] uppercase text-white">{title}</h3>
        <div className="mt-2 text-[14px] font-light leading-[22px] text-[#A3A3A3]">
          {children}
        </div>
      </div>
    </div>
  );
}

export function DocSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="pb-20">
      <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white uppercase mb-8">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function DocTable({ rows }: { rows: [string, string][] }) {
  return (
    <div className="p-[1px] rounded-[24px] bg-gradient-to-b from-white/10 via-white/5 to-transparent">
      <div className="bg-[rgba(15,15,15,0.95)] rounded-[23px] divide-y divide-white/10">
        {rows.map(([a, b]) => (
          <div
            key={a}
            className="grid sm:grid-cols-[2fr_3fr] gap-2 sm:gap-8 px-6 py-5"
          >
            <p className="text-[14px] text-white">{a}</p>
            <p className="text-[14px] font-light text-[#A3A3A3]">{b}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
