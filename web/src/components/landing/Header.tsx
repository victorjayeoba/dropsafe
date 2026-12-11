"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import FluidButton from "./FluidButton";

const LINKS = [
  ["/how-it-works", "How it works"],
  ["/shop", "Shop"],
  ["/rider", "Rider"],
  ["/merchant", "Merchant"],
  ["/redteam", "Red team"],
  ["/proof", "Proof"],
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  return (
    <header className="sticky z-50 relative top-0">
      <div className="sm:px-6 lg:px-8 max-w-7xl border-slate-50/5 mr-auto ml-auto pr-4 pl-4">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight text-white"
          >
            <img src="/brand/mark.svg" alt="" width={28} height={28} />
            <span>
              Drop<span className="text-[#F97316]">Safe</span>
            </span>
          </Link>
          <nav className="hidden md:flex border-slate-50/5 border rounded-full pr-4 pl-4 backdrop-blur-lg gap-x-1 gap-y-1 items-center">
            {LINKS.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                aria-current={path === href ? "page" : undefined}
                className="hover:text-white aria-[current=page]:text-white text-sm font-medium text-zinc-300 pt-2 pr-3 pb-2 pl-3"
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="flex gap-2 gap-x-2 gap-y-2 items-center">
            <FluidButton
              aria-label="Open demo"
              className="hidden sm:inline-flex group overflow-hidden cursor-pointer select-none transition-all duration-300 hover:scale-[1.02] hover:border-orange-400/40 hover:shadow-[0_0_50px_rgba(249,115,22,0.2)_inset,0_0_30px_rgba(249,115,22,0.15)] active:scale-[0.98] outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50 border-orange-400/20 border rounded-full pt-2 pr-5 pb-2 pl-5 relative shadow-[0_0_40px_rgba(249,115,22,0.1)_inset,0_0_20px_rgba(249,115,22,0.05)] items-center justify-center"
              href="/dashboard"
            >
              <div className="absolute inset-0 rounded-full border border-white/5 opacity-50 pointer-events-none" />
              <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-orange-200/30 to-transparent pointer-events-none" />
              <span className="relative z-10 flex items-center gap-2 text-orange-50 text-sm font-medium tracking-wide drop-shadow-[0_0_12px_rgba(233,213,255,0.6)]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  data-lucide="log-in"
                  className="lucide lucide-log-in h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="m10 17 5-5-5-5" />
                  <path d="M15 12H3" />
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                </svg>{" "}
                <span>Open demo</span>
              </span>{" "}
            </FluidButton>{" "}
            <button
              type="button"
              id="mobile-menu-btn"
              className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-zinc-300 hover:text-white hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-orange-500 transition-colors"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-menu"
                aria-hidden="true"
              >
                {open ? (
                  <>
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </>
                ) : (
                  <>
                    <line x1="4" x2="20" y1="12" y2="12" />
                    <line x1="4" x2="20" y1="6" y2="6" />
                    <line x1="4" x2="20" y1="18" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Navigation Menu */}
      <div
        id="mobile-menu"
        className={`${open ? "" : "hidden "}md:hidden absolute w-full left-0 top-16 bg-[#0c0a09]/95 backdrop-blur-xl border-t border-white/10 shadow-2xl z-40`}
      >
        <div className="space-y-1 px-4 pb-3 pt-4">
          {LINKS.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="block px-3 py-2.5 rounded-md text-base font-medium text-zinc-300 hover:text-white hover:bg-white/5 transition-colors"
            >
              {label}
            </Link>
          ))}
        </div>
        <div className="px-4 pb-6 pt-4 border-t border-white/10 sm:hidden">
          <Link
            href="/dashboard"
            onClick={() => setOpen(false)}
            className="w-full inline-flex cursor-pointer select-none transition-all duration-300 hover:border-orange-400/40 outline-none border-orange-400/20 border rounded-full pt-2.5 pr-5 pb-2.5 pl-5 items-center justify-center bg-orange-400/10 shadow-[0_0_20px_rgba(249,115,22,0.1)_inset]"
          >
            <span className="flex items-center gap-2 text-orange-50 text-base font-medium tracking-wide drop-shadow-[0_0_12px_rgba(233,213,255,0.6)]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-log-in"
              >
                <path d="m10 17 5-5-5-5" />
                <path d="M15 12H3" />
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
              </svg>{" "}
              <span>Open demo</span>
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
