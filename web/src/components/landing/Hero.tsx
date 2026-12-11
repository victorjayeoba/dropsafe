import AppPreview from "./AppPreview";
import FluidButton from "./FluidButton";

export default function Hero() {
  return (
    <section className="z-10 mt-0 relative">
      <div
        className="px-4 sm:px-6 lg:px-8 sm:pt-16 max-w-6xl mt-0 mr-auto mb-0 ml-auto pt-16"
        style={{
          maskImage:
            "linear-gradient(180deg, transparent, black 0%, black 60%, transparent)",
          WebkitMaskImage:
            "linear-gradient(180deg, transparent, black 0%, black 60%, transparent)",
        }}
      >
        <div className="flex flex-col text-left mt-12 mr-auto ml-auto space-y-6 items-start">
          <div className="mb-6">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-zinc-200 bg-slate-950/50 border-white/10 border rounded-full pt-1 pr-3 pb-1 pl-3 backdrop-blur-xl">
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
                data-lucide="sparkles"
                aria-hidden="true"
                className="lucide lucide-sparkles h-3.5 w-3.5 text-orange-300"
              >
                <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
                <path d="M20 2v4" />
                <path d="M22 4h-4" />
                <circle cx="4" cy="20" r="2" />
              </svg>{" "}
              Live on QDay Aevum testnet
            </span>
          </div>
          <span
            className="block bg-clip-text text-6xl sm:text-8xl font-semibold text-transparent tracking-tight text-left bg-white max-w-2xl pt-0 pb-3"
            style={{
              maskImage:
                "linear-gradient(140deg, transparent, black 10%, black 65%, transparent)",
              WebkitMaskImage:
                "linear-gradient(140deg, transparent, black 10%, black 65%, transparent)",
            }}
          >
            Pays only for what arrives
          </span>
          <p
            className="sm:text-lg text-base text-white/80 max-w-lg mt-0 pt-2 pr-4 pb-2 drop-shadow-lg"
            style={{
              maskImage:
                "linear-gradient(180deg, transparent, black 25%, black 70%, transparent)",
              WebkitMaskImage:
                "linear-gradient(180deg, transparent, black 25%, black 70%, transparent)",
            }}
          >
            Your AI agent can order a parcel. The money waits in escrow and only
            moves when the rider hands it over and enters the delivery code.
          </p>
          <div className="flex gap-3 mt-8 mb-0 pb-[60px] gap-x-3 gap-y-3 items-center">
            <FluidButton
              href="/shop"
              className="group overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:border-orange-400/40 hover:shadow-[0_0_50px_rgba(249,115,22,0.2)_inset,0_0_30px_rgba(249,115,22,0.15)] active:scale-[0.98] outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50 inline-flex items-center justify-center cursor-pointer bg-gradient-to-r from-[#0d182b] to-[#050914] border-orange-400/20 border rounded-full pt-3.5 pr-8 pb-3.5 pl-8 relative shadow-[0_0_40px_rgba(249,115,22,0.1)_inset,0_0_20px_rgba(249,115,22,0.05)]"
            >
              {" "}
              {/* Structural Highlights */}
              <div className="absolute inset-0 rounded-full border border-white/5 opacity-50 pointer-events-none" />
              <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-orange-200/30 to-transparent pointer-events-none" />
              {/* Button Content */}
              <div className="relative z-10 flex items-center justify-center gap-2">
                <span className="text-orange-50 text-base font-normal tracking-wide drop-shadow-[0_0_12px_rgba(233,213,255,0.6)]">
                  Try the demo
                </span>{" "}
                <span className="inline-flex items-center justify-center z-10 bg-orange-400/10 w-7 h-7 rounded-full relative shadow-[0_0_10px_rgba(249,115,22,0.2)_inset] border border-orange-400/20 ml-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-orange-50"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </div>
            </FluidButton>{" "}
            <a
              href="/how-it-works"
              className="inline-flex items-center gap-2 hover:bg-white/5 text-sm font-medium text-zinc-200 bg-slate-950/50 border-white/10 border rounded-full pt-2.5 pr-5 pb-2.5 pl-5 backdrop-blur-xl"
            >
              How it works
            </a>
          </div>
        </div>
        <AppPreview />
      </div>
    </section>
  );
}
