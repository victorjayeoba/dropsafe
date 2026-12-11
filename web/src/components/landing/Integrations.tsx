import ChromaGrid from "./ChromaGrid";
import Spotlight from "./Spotlight";

export default function Integrations() {
  return (
    <section
      className="overflow-hidden bg-[#0F0F0F] w-full pt-24 pb-24 relative"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Grid backdrop lines */}
      <div className="absolute inset-0 pointer-events-none flex justify-center w-full max-w-[1600px] mx-auto z-0">
        <div className="h-full w-full border-x border-white/5 relative flex justify-between">
          {/* Vertical lines */}
          <div className="h-full w-px bg-white/5 absolute left-1/3 hidden lg:block" />
          <div className="h-full w-px bg-white/5 absolute right-1/3 hidden lg:block" />
          {/* Top/bottom technical borders */}
          <div
            className="absolute top-0 w-full h-[8px]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 8px)",
            }}
          />
          <div
            className="absolute bottom-0 w-full h-[8px]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 8px)",
            }}
          />
        </div>
      </div>
      <div className="z-10 md:px-8 max-w-6xl mr-auto ml-auto pr-6 pl-6 relative">
        {/* Header */}
        <div className="flex flex-col text-center mb-24 items-center">
          <div className="text-[#F97316] text-[12px] uppercase font-light mb-6 tracking-[1.2px] font-sans">
            [ BUILT ON ]
          </div>
          <h2 className="text-5xl sm:text-6xl text-[#FFFFFF] tracking-tight font-medium uppercase font-sans">
            Real rails, real tokens
          </h2>
          <p className="mt-6 text-[#A3A3A3] text-[12px] uppercase font-light tracking-[0.1em] max-w-2xl leading-[19.5px] font-sans">
            Every order settles on QDay Aevum in tUSD8. Every step has a
            transaction you can open on the explorer.
          </p>
        </div>
        {/* ChromaGrid Container */}
        <ChromaGrid>
          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 gap-x-6 gap-y-6 relative z-10">
            {/* Card 1: AEVUM */}
            <Spotlight className="chroma-card p-[1px] rounded-[24px] bg-gradient-to-b from-white/10 via-white/5 to-transparent shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.8)] relative group h-full cursor-pointer">
              <div className="h-full rounded-[23px] bg-[rgba(15,15,15,0.95)] overflow-hidden relative shadow-[inset_0px_1px_1px_0px_rgba(255,255,255,0.1),inset_0px_-2px_4px_0px_rgba(0,0,0,0.9)] flex flex-col p-[24px] backdrop-blur-[64px]">
                <img
                  src="/landing/be4d1bcf-7feb-4d86-bf4f-5ca227af720f_800w.jpg"
                  alt="GitHub Network"
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-15 transition-transform duration-[15000ms] ease-out group-hover:scale-110 pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/95 via-[#000000]/80 to-transparent pointer-events-none" />
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-0 opacity-0 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.1), transparent 60%)",
                  }}
                />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-16">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-[#F97316]"
                    >
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                    </svg>
                    <div className="flex items-center gap-2 px-2 py-1 bg-white/5 border border-white/10 rounded-[4px]">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#F97316] shadow-[0_0_8px_#F97316]" />
                      <span className="text-[#A3A3A3] text-[10px] tracking-[1.2px] uppercase font-sans">
                        Live
                      </span>
                    </div>
                  </div>
                  <h3 className="text-[16px] text-[#FFFFFF] font-normal leading-[24px] uppercase mb-2 font-sans">
                    QDay Aevum
                  </h3>
                  <p className="text-[#A3A3A3] text-[12px] uppercase font-light leading-[19.5px] flex-grow mb-8 font-sans">
                    The EVM chain the escrow runs on. Every order, delivery and
                    refund is a transaction on chain 44005.
                  </p>
                  <div className="flex justify-between items-end border-t border-white/10 pt-4">
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 bg-[#000000] border border-white/10 rounded-full flex items-center justify-center text-[8px] text-[#FFFFFF] font-sans relative z-30">
                        B
                      </div>
                      <div className="w-6 h-6 bg-[#000000] border border-white/10 rounded-full flex items-center justify-center text-[8px] text-[#FFFFFF] font-sans relative z-20">
                        M
                      </div>
                      <div className="w-6 h-6 bg-[#000000] border border-white/10 rounded-full flex items-center justify-center text-[8px] text-[#FFFFFF] font-sans relative z-10">
                        R
                      </div>
                    </div>
                    <span className="text-[#A3A3A3] text-[10px] tracking-[1.2px] uppercase font-sans">
                      CHAIN 44005
                    </span>
                  </div>
                </div>
              </div>
            </Spotlight>
            {/* Card 2: TUSD8 */}
            <Spotlight className="chroma-card p-[1px] rounded-[24px] bg-gradient-to-b from-white/10 via-white/5 to-transparent shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.8)] relative group h-full cursor-pointer">
              <div className="h-full rounded-[23px] bg-[rgba(15,15,15,0.95)] overflow-hidden relative shadow-[inset_0px_1px_1px_0px_rgba(255,255,255,0.1),inset_0px_-2px_4px_0px_rgba(0,0,0,0.9)] flex flex-col p-[24px] backdrop-blur-[64px]">
                <img
                  src="/landing/888350e7-324c-4318-a356-ff129608b385_800w.webp"
                  alt="Slack Network"
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-15 transition-transform duration-[15000ms] ease-out group-hover:scale-110 pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/95 via-[#000000]/80 to-transparent pointer-events-none" />
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-0 opacity-0 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.1), transparent 60%)",
                  }}
                />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-16">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-[#A3A3A3]"
                    >
                      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                      <path d="m7.5 4.21 4.5 2.6 4.5-2.6" />
                      <path d="M12 17.5V22" />
                      <path d="M3.27 6.96 8 12.01 8 17" />
                      <path d="M12 17.5V12l-5-3" />
                    </svg>
                    <div className="flex items-center gap-2 px-2 py-1 bg-white/5 border border-white/10 rounded-[4px]">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#A3A3A3]" />
                      <span className="text-[#A3A3A3] text-[10px] tracking-[1.2px] uppercase font-sans">
                        In use
                      </span>
                    </div>
                  </div>
                  <h3 className="text-[16px] text-[#FFFFFF] font-normal leading-[24px] uppercase mb-2 font-sans">
                    tUSD8
                  </h3>
                  <p className="text-[#A3A3A3] text-[12px] uppercase font-light leading-[19.5px] flex-grow mb-8 font-sans">
                    The test stablecoin. Six decimals, with EIP-3009 and
                    EIP-2612 signatures for gasless payments.
                  </p>
                  <div className="flex justify-between items-end border-t border-white/10 pt-4">
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 bg-[#000000] border border-white/10 rounded-full flex items-center justify-center text-[8px] text-[#FFFFFF] font-sans relative z-20">
                        A
                      </div>
                      <div className="w-6 h-6 bg-[#000000] border border-white/10 rounded-full flex items-center justify-center text-[8px] text-[#FFFFFF] font-sans relative z-10">
                        T
                      </div>
                    </div>
                    <span className="text-[#A3A3A3] text-[10px] tracking-[1.2px] uppercase font-sans">
                      6 DECIMALS
                    </span>
                  </div>
                </div>
              </div>
            </Spotlight>
            {/* Card 3: CLAUDE */}
            <Spotlight className="chroma-card p-[1px] rounded-[24px] bg-gradient-to-b from-white/10 via-white/5 to-transparent shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.8)] relative group h-full cursor-pointer">
              <div className="h-full rounded-[23px] bg-[rgba(15,15,15,0.95)] overflow-hidden relative shadow-[inset_0px_1px_1px_0px_rgba(255,255,255,0.1),inset_0px_-2px_4px_0px_rgba(0,0,0,0.9)] flex flex-col p-[24px] backdrop-blur-[64px]">
                <img
                  src="/landing/c9104c6d-9521-4057-b664-ed476bf3039e_800w.webp"
                  alt="Figma Design"
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-15 transition-transform duration-[15000ms] ease-out group-hover:scale-110 pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/95 via-[#000000]/80 to-transparent pointer-events-none" />
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-0 opacity-0 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.1), transparent 60%)",
                  }}
                />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-16">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-[#F97316]"
                    >
                      <circle cx="8" cy="8" r="6" />
                      <path d="M18.09 10.37A6 6 0 1 1 10.34 18" />
                      <path d="M7 6h1v4" />
                    </svg>
                    <div className="flex items-center gap-2 px-2 py-1 bg-white/5 border border-white/10 rounded-[4px]">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#F97316] shadow-[0_0_8px_#F97316]" />
                      <span className="text-[#A3A3A3] text-[10px] tracking-[1.2px] uppercase font-sans">
                        Live
                      </span>
                    </div>
                  </div>
                  <h3 className="text-[16px] text-[#FFFFFF] font-normal leading-[24px] uppercase mb-2 font-sans">
                    Claude agents
                  </h3>
                  <p className="text-[#A3A3A3] text-[12px] uppercase font-light leading-[19.5px] flex-grow mb-8 font-sans">
                    Shopping, dispatch and support agents act through contract
                    tools. None of them can move money outside their scope.
                  </p>
                  <div className="flex justify-between items-end border-t border-white/10 pt-4">
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 bg-[#000000] border border-white/10 rounded-full flex items-center justify-center text-[8px] text-[#FFFFFF] font-sans relative z-30">
                        S
                      </div>
                      <div className="w-6 h-6 bg-[#000000] border border-white/10 rounded-full flex items-center justify-center text-[8px] text-[#FFFFFF] font-sans relative z-20">
                        D
                      </div>
                      <div className="w-6 h-6 bg-[#000000] border border-white/10 rounded-full flex items-center justify-center text-[8px] text-[#FFFFFF] font-sans relative z-10">
                        R
                      </div>
                    </div>
                    <span className="text-[#A3A3A3] text-[10px] tracking-[1.2px] uppercase font-sans">
                      3 AGENTS
                    </span>
                  </div>
                </div>
              </div>
            </Spotlight>
            {/* Card 4: PAYEE */}
            <Spotlight className="chroma-card p-[1px] rounded-[24px] bg-gradient-to-b from-white/10 via-white/5 to-transparent shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.8)] relative group h-full cursor-pointer">
              <div className="h-full rounded-[23px] bg-[rgba(15,15,15,0.95)] overflow-hidden relative shadow-[inset_0px_1px_1px_0px_rgba(255,255,255,0.1),inset_0px_-2px_4px_0px_rgba(0,0,0,0.9)] flex flex-col p-[24px] backdrop-blur-[64px]">
                <img
                  src="/landing/20e4f973-d255-4520-bfe1-23b36f92e7c9_800w.webp"
                  alt="Notion Docs"
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-15 transition-transform duration-[15000ms] ease-out group-hover:scale-110 pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/95 via-[#000000]/80 to-transparent pointer-events-none" />
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-0 opacity-0 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.1), transparent 60%)",
                  }}
                />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-16">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-[#A3A3A3]"
                    >
                      <rect width="18" height="18" x="3" y="3" rx="2" />
                      <path d="M9 3v18" />
                    </svg>
                    <div className="flex items-center gap-2 px-2 py-1 bg-white/5 border border-white/10 rounded-[4px]">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#A3A3A3]" />
                      <span className="text-[#A3A3A3] text-[10px] tracking-[1.2px] uppercase font-sans">
                        In use
                      </span>
                    </div>
                  </div>
                  <h3 className="text-[16px] text-[#FFFFFF] font-normal leading-[24px] uppercase mb-2 font-sans">
                    Confirmation of Payee
                  </h3>
                  <p className="text-[#A3A3A3] text-[12px] uppercase font-light leading-[19.5px] flex-grow mb-8 font-sans">
                    Merchants register a name on-chain. Payment to a swapped or
                    unknown address is refused.
                  </p>
                  <div className="flex justify-between items-end border-t border-white/10 pt-4">
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 bg-[#000000] border border-white/10 rounded-full flex items-center justify-center text-[8px] text-[#FFFFFF] font-sans relative z-20">
                        C
                      </div>
                      <div className="w-6 h-6 bg-[#000000] border border-white/10 rounded-full flex items-center justify-center text-[8px] text-[#FFFFFF] font-sans relative z-10">
                        N
                      </div>
                    </div>
                    <span className="text-[#A3A3A3] text-[10px] tracking-[1.2px] uppercase font-sans">
                      NAMED PAYEES
                    </span>
                  </div>
                </div>
              </div>
            </Spotlight>
            {/* Card 5: FOUNDRY */}
            <Spotlight className="chroma-card p-[1px] rounded-[24px] bg-gradient-to-b from-white/10 via-white/5 to-transparent shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.8)] relative group h-full cursor-pointer">
              <div className="h-full rounded-[23px] bg-[rgba(15,15,15,0.95)] overflow-hidden relative shadow-[inset_0px_1px_1px_0px_rgba(255,255,255,0.1),inset_0px_-2px_4px_0px_rgba(0,0,0,0.9)] flex flex-col p-[24px] backdrop-blur-[64px]">
                <img
                  src="/landing/d570847f-b2be-4b89-b79a-648e283b7f4e_800w.webp"
                  alt="Linear Integration"
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-15 transition-transform duration-[15000ms] ease-out group-hover:scale-110 pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/95 via-[#000000]/80 to-transparent pointer-events-none" />
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-0 opacity-0 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.1), transparent 60%)",
                  }}
                />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-16">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-[#A3A3A3]"
                    >
                      <path d="M20 7h-9" />
                      <path d="M14 17H5" />
                      <circle cx="17" cy="17" r="3" />
                      <circle cx="7" cy="7" r="3" />
                    </svg>
                    <div className="flex items-center gap-2 px-2 py-1 bg-white/5 border border-white/10 rounded-[4px]">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#A3A3A3]" />
                      <span className="text-[#A3A3A3] text-[10px] tracking-[1.2px] uppercase font-sans">
                        In use
                      </span>
                    </div>
                  </div>
                  <h3 className="text-[16px] text-[#FFFFFF] font-normal leading-[24px] uppercase mb-2 font-sans">
                    Foundry
                  </h3>
                  <p className="text-[#A3A3A3] text-[12px] uppercase font-light leading-[19.5px] flex-grow mb-8 font-sans">
                    29 tests cover escrow, delivery codes, refunds, agent keys
                    and every attack on the red team page.
                  </p>
                  <div className="flex justify-between items-end border-t border-white/10 pt-4">
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 bg-[#000000] border border-white/10 rounded-full flex items-center justify-center text-[8px] text-[#FFFFFF] font-sans relative z-20">
                        K
                      </div>
                      <div className="w-6 h-6 bg-[#000000] border border-white/10 rounded-full flex items-center justify-center text-[8px] text-[#FFFFFF] font-sans relative z-10">
                        T
                      </div>
                    </div>
                    <span className="text-[#A3A3A3] text-[10px] tracking-[1.2px] uppercase font-sans">
                      29 TESTS
                    </span>
                  </div>
                </div>
              </div>
            </Spotlight>
            {/* Card 6: CONTRACT */}
            <Spotlight className="chroma-card p-[1px] rounded-[24px] bg-gradient-to-b from-[#F97316]/30 via-white/5 to-transparent shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.8)] relative group h-full cursor-pointer">
              <div className="h-full rounded-[23px] bg-[rgba(15,15,15,0.95)] overflow-hidden relative shadow-[inset_0px_1px_1px_0px_rgba(255,255,255,0.1),inset_0px_-2px_4px_0px_rgba(0,0,0,0.9)] flex flex-col p-[24px] backdrop-blur-[64px]">
                <img
                  src="/landing/08e0d7be-ab43-4f31-8421-2f7f95df2cc8_800w.webp"
                  alt="API Gateway"
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-20 transition-transform duration-[15000ms] ease-out group-hover:scale-110 pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/95 via-[#000000]/80 to-transparent pointer-events-none" />
                <div className="absolute inset-0 shadow-[inset_0px_0px_25px_0px_rgba(249,115,22,0.1)] pointer-events-none" />
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-0 opacity-0 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.1), transparent 60%)",
                  }}
                />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-16">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-[#F97316]"
                    >
                      <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    <div className="flex items-center gap-2 px-2 py-1 bg-[#F97316]/10 border border-[#F97316]/30 rounded-[4px]">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#F97316] shadow-[0_0_8px_#F97316] animate-pulse" />
                      <span className="text-[#F97316] text-[10px] tracking-[1.2px] uppercase font-sans">
                        Source
                      </span>
                    </div>
                  </div>
                  <h3 className="text-[16px] text-[#FFFFFF] font-normal leading-[24px] uppercase mb-2 font-sans">
                    One contract
                  </h3>
                  <p className="text-[#A3A3A3] text-[12px] uppercase font-light leading-[19.5px] flex-grow mb-8 font-sans">
                    Every rule lives in a single Solidity contract. Read how the
                    escrow, keys and refunds fit together.
                  </p>
                  <div className="flex justify-between items-end border-t border-white/10 pt-4">
                    <a
                      href="/how-it-works"
                      className="inline-flex items-center gap-2 text-[#F97316] text-[10px] uppercase tracking-[1.2px] hover:text-[#FFFFFF] transition-colors duration-300 font-sans"
                    >
                      How it works{" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </Spotlight>
          </div>
          {/* ChromaGrid Overlays */}
          <div
            className="absolute inset-[-20px] pointer-events-none z-30 rounded-[32px]"
            style={{
              backdropFilter: "grayscale(1) brightness(0.78)",
              WebkitBackdropFilter: "grayscale(1) brightness(0.78)",
              background: "rgba(0,0,0,0.001)",
              maskImage:
                "radial-gradient(circle var(--r) at var(--x) var(--y), transparent 0%, transparent 15%, rgba(0,0,0,0.10) 30%, rgba(0,0,0,0.22) 45%, rgba(0,0,0,0.35) 60%, rgba(0,0,0,0.50) 75%, rgba(0,0,0,0.68) 88%, white 100%)",
              WebkitMaskImage:
                "radial-gradient(circle var(--r) at var(--x) var(--y), transparent 0%, transparent 15%, rgba(0,0,0,0.10) 30%, rgba(0,0,0,0.22) 45%, rgba(0,0,0,0.35) 60%, rgba(0,0,0,0.50) 75%, rgba(0,0,0,0.68) 88%, white 100%)",
            }}
          />
          <div
            className="absolute inset-[-20px] pointer-events-none transition-opacity duration-[250ms] z-40 rounded-[32px]"
            style={{
              backdropFilter: "grayscale(1) brightness(0.78)",
              WebkitBackdropFilter: "grayscale(1) brightness(0.78)",
              background: "rgba(0,0,0,0.001)",
              maskImage:
                "radial-gradient(circle var(--r) at var(--x) var(--y), white 0%, white 15%, rgba(255,255,255,0.90) 30%, rgba(255,255,255,0.78) 45%, rgba(255,255,255,0.65) 60%, rgba(255,255,255,0.50) 75%, rgba(255,255,255,0.32) 88%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(circle var(--r) at var(--x) var(--y), white 0%, white 15%, rgba(255,255,255,0.90) 30%, rgba(255,255,255,0.78) 45%, rgba(255,255,255,0.65) 60%, rgba(255,255,255,0.50) 75%, rgba(255,255,255,0.32) 88%, transparent 100%)",
            }}
            data-chroma-fade
          />
        </ChromaGrid>
        {/* CTA Area */}
        <div className="mt-24 text-center">
          <a
            href="/redteam"
            className="w-fit flex items-center justify-center gap-2 text-[#0F0F0F] text-[16px] font-normal leading-[24px] bg-[#FFFFFF] hover:bg-white/80 transition-colors duration-300 px-[24px] py-[10px] rounded-[8px] border border-white/10 mx-auto group uppercase font-sans"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="M12 5v14" />
            </svg>{" "}
            <span>Open red team</span>
          </a>
          <p className="mt-6 text-[#A3A3A3] text-[12px] uppercase font-light tracking-[0.1em] font-sans">
            Think you can break it? Try the six attacks yourself.
          </p>
        </div>
      </div>
    </section>
  );
}
