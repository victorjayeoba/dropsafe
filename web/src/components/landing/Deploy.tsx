export default function Deploy() {
  return (
    <section className="z-10 mt-10 relative">
      <div className="max-w-5xl sm:px-6 lg:px-8 mr-auto ml-auto pr-4 pb-20 pl-4">
        <div className="p-[1px] rounded-[24px] bg-gradient-to-b from-white/10 via-white/5 to-transparent shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.8)] relative group max-w-4xl mx-auto">
          <div className="relative overflow-hidden h-full bg-[rgba(15,15,15,0.95)] rounded-[23px] px-[24px] py-[64px] sm:px-[64px] sm:py-[80px] shadow-[inset_0px_1px_1px_0px_rgba(255,255,255,0.1),inset_0px_-2px_4px_0px_rgba(0,0,0,0.9)] backdrop-blur-[64px] flex flex-col items-center text-center">
            <img
              src="/landing/9e0e0c01-d572-4307-82b4-b6b6b6027522_1600w.webp"
              alt=""
              className="absolute inset-0 w-full h-full object-cover grayscale opacity-15 transition-transform duration-[15000ms] ease-out group-hover:scale-110 pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/95 via-[#000000]/80 to-transparent pointer-events-none" />
            <div className="relative z-10 flex flex-col items-center">
              <div className="text-[#F97316] text-[12px] uppercase font-light mb-6 tracking-[1.2px] font-sans">
                [ TRY IT ]
              </div>
              <h2 className="text-4xl sm:text-5xl font-medium tracking-tight text-[#FFFFFF] uppercase font-sans">
                See it work on-chain
              </h2>
              <p className="mt-6 text-[12px] text-[#A3A3A3] font-light uppercase tracking-[0.1em] max-w-2xl leading-[19.5px] font-sans">
                Place an order, deliver it, then try to break it. Every step
                links to the explorer.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 w-full sm:w-auto">
                <a
                  href="/shop"
                  className="inline-flex items-center justify-center gap-2 text-[#0F0F0F] text-[16px] font-normal leading-[24px] bg-[#FFFFFF] hover:bg-white/80 transition-colors duration-300 px-[24px] py-[10px] rounded-[8px] border border-white/10 uppercase font-sans w-full sm:w-auto"
                >
                  Open the demo{" "}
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
                    data-lucide="arrow-right"
                    aria-hidden="true"
                    className="lucide lucide-arrow-right"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>{" "}
                <a
                  href="/redteam"
                  className="inline-flex items-center justify-center gap-2 rounded-none p-0 text-[16px] font-normal leading-[24px] text-[#A3A3A3] uppercase hover:text-[#FFFFFF] transition-colors font-sans w-full sm:w-auto"
                >
                  Run the attacks{" "}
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
                    data-lucide="arrow-right"
                    aria-hidden="true"
                    className="lucide lucide-arrow-right"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
