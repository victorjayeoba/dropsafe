export default function Cta() {
  return (
    <section className="relative">
      <div className="sm:px-6 lg:px-8 max-w-6xl mr-auto ml-auto pr-4 pb-8 pl-4">
        <div className="grid gap-10 pt-4 md:grid-cols-12 md:gap-8 md:pt-8">
          <div className="md:col-span-7 lg:col-span-8">
            <h1 className="leading-none sm:text-7xl lg:text-[128px] lg:leading-[128px] text-5xl font-medium text-white tracking-tight uppercase font-sans">
              <span className="block text-[#FFFFFF] pt-0 pb-3">Order.</span>{" "}
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-[#F97316]/50 to-[#F97316] pt-0 pb-3">
                Get paid.
              </span>
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-[12px] font-light leading-[19.5px] text-[#A3A3A3] uppercase">
              <div className="flex items-center gap-2 font-sans">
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
                  data-lucide="zap"
                  aria-hidden="true"
                  className="lucide lucide-zap h-4 w-4 text-[#F97316]"
                >
                  <path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />
                </svg>{" "}
                No trust
              </div>
              <div className="h-px w-12 bg-white/10 hidden sm:block" />
              <div className="flex items-center gap-2 font-sans">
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
                  data-lucide="users"
                  aria-hidden="true"
                  className="lucide lucide-users h-4 w-4 text-[#F97316]"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <circle cx="9" cy="7" r="4" />
                </svg>{" "}
                needed
              </div>
            </div>
          </div>
          <div className="md:col-span-5 lg:col-span-4 flex flex-col justify-center">
            <p className="text-[12px] font-light leading-[19.5px] text-[#A3A3A3] font-sans uppercase">
              The buyer can't be overcharged, the merchant can't be skipped, and
              the rider can't release money without being at the door.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="/shop"
                className="inline-flex items-center gap-2 text-[#0F0F0F] text-[16px] font-normal leading-[24px] bg-[#FFFFFF] rounded-[8px] p-[10px] border border-white/10 uppercase transition-colors hover:bg-white/80"
              >
                Place an order{" "}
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
                  className="lucide lucide-arrow-right w-4 h-4"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>{" "}
              <a
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-none p-0 text-[16px] font-normal leading-[24px] text-[#A3A3A3] uppercase hover:text-[#FFFFFF] transition-colors"
              >
                Live activity{" "}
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
                  data-lucide="play"
                  aria-hidden="true"
                  className="lucide lucide-play h-4 w-4"
                >
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-16">
          {/* Card 1 */}
          <article className="p-[1px] rounded-[24px] bg-gradient-to-b from-white/10 via-white/5 to-transparent relative group">
            <div className="relative overflow-hidden h-full bg-[rgba(15,15,15,0.95)] rounded-[23px] p-[24px] shadow-[inset_0px_1px_1px_0px_rgba(255,255,255,0.1),inset_0px_-2px_4px_0px_rgba(0,0,0,0.9)] backdrop-blur-[64px] flex flex-col">
              <div className="flex items-start justify-between z-10">
                <span className="inline-flex items-center rounded-[4px] bg-white/5 border border-white/10 px-2 py-1 text-[12px] font-light uppercase text-[#A3A3A3] font-sans">
                  Buyer
                </span>{" "}
                <a
                  href="/shop"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-white/10 bg-white/5 text-[#A3A3A3] hover:text-[#FFFFFF] transition-colors"
                  aria-label="Open the shop"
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
                    data-lucide="expand"
                    aria-hidden="true"
                    className="lucide lucide-expand h-4 w-4"
                  >
                    <path d="m15 15 6 6" />
                    <path d="m15 9 6-6" />
                    <path d="M21 16v5h-5" />
                    <path d="M21 8V3h-5" />
                    <path d="M3 16v5h5" />
                    <path d="m3 21 6-6" />
                    <path d="M3 8V3h5" />
                    <path d="M9 9 3 3" />
                  </svg>
                </a>
              </div>
              <div className="z-10 mt-6 flex-grow">
                <h3 className="text-[16px] font-normal leading-[24px] uppercase text-[#FFFFFF] font-sans">
                  Order with your agent
                </h3>
                <p className="text-[12px] font-light leading-[19.5px] text-[#A3A3A3] mt-2 uppercase">
                  Ask the shopping agent for what you need. It pays into escrow,
                  never straight to the seller.
                </p>
              </div>
              <div className="mt-6 overflow-hidden rounded-[16px] border border-white/5 z-10">
                <img
                  alt="Buyer ordering"
                  className="aspect-[3/4] w-full object-cover grayscale opacity-70 group-hover:opacity-100 transition-opacity duration-700"
                  src="/landing/buyer.jpg"
                />
              </div>
            </div>
          </article>
          {/* Card 2 */}
          <article className="p-[1px] rounded-[24px] bg-gradient-to-b from-white/10 via-white/5 to-transparent relative group">
            <div className="relative overflow-hidden h-full bg-[rgba(15,15,15,0.95)] rounded-[23px] p-[24px] shadow-[inset_0px_1px_1px_0px_rgba(255,255,255,0.1),inset_0px_-2px_4px_0px_rgba(0,0,0,0.9)] backdrop-blur-[64px] flex flex-col">
              <div className="flex items-start justify-between z-10">
                <span className="inline-flex items-center rounded-[4px] bg-white/5 border border-white/10 px-2 py-1 text-[12px] font-light uppercase text-[#A3A3A3] font-sans">
                  Rider
                </span>{" "}
                <a
                  href="/rider"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-white/10 bg-white/5 text-[#A3A3A3] hover:text-[#FFFFFF] transition-colors"
                  aria-label="Open the rider app"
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
                    data-lucide="users"
                    aria-hidden="true"
                    className="lucide lucide-users h-4 w-4"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <circle cx="9" cy="7" r="4" />
                  </svg>
                </a>
              </div>
              <div className="z-10 mt-6 flex-grow">
                <h3 className="text-[16px] font-normal leading-[24px] uppercase text-[#FFFFFF] font-sans">
                  Deliver and release
                </h3>
                <p className="text-[12px] font-light leading-[19.5px] text-[#A3A3A3] mt-2 uppercase">
                  Enter the buyer's code at the door. It still works offline.
                </p>
              </div>
              <div className="mt-6 overflow-hidden rounded-[16px] border border-white/5 z-10">
                <img
                  alt="Rider delivering"
                  className="aspect-[3/4] w-full object-cover grayscale opacity-70 group-hover:opacity-100 transition-opacity duration-700"
                  src="/landing/rider.jpg"
                />
              </div>
            </div>
          </article>
          {/* Card 3 */}
          <article className="p-[1px] rounded-[24px] bg-gradient-to-b from-white/10 via-white/5 to-transparent relative group">
            <div className="relative overflow-hidden h-full bg-[rgba(15,15,15,0.95)] rounded-[23px] p-[24px] shadow-[inset_0px_1px_1px_0px_rgba(255,255,255,0.1),inset_0px_-2px_4px_0px_rgba(0,0,0,0.9)] backdrop-blur-[64px] flex flex-col">
              <div className="flex items-start justify-between z-10">
                <span className="inline-flex items-center rounded-[4px] bg-white/5 border border-white/10 px-2 py-1 text-[12px] font-light uppercase text-[#A3A3A3] font-sans">
                  Merchant
                </span>{" "}
                <a
                  href="/merchant"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-white/10 bg-white/5 text-[#A3A3A3] hover:text-[#FFFFFF] transition-colors"
                  aria-label="Open the merchant view"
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
                    data-lucide="trending-up"
                    aria-hidden="true"
                    className="lucide lucide-trending-up h-4 w-4"
                  >
                    <path d="M16 7h6v6" />
                    <path d="m22 7-8.5 8.5-5-5L2 17" />
                  </svg>
                </a>
              </div>
              <div className="z-10 mt-6 flex-grow">
                <h3 className="text-[16px] font-normal leading-[24px] uppercase text-[#FFFFFF] font-sans">
                  Get paid on arrival
                </h3>
                <p className="text-[12px] font-light leading-[19.5px] text-[#A3A3A3] mt-2 uppercase">
                  See open orders, approve refunds and revoke agent keys in one
                  place.
                </p>
              </div>
              <div className="mt-6 overflow-hidden rounded-[16px] border border-white/5 z-10">
                <img
                  alt="Merchant dashboard"
                  className="aspect-[3/4] w-full object-cover grayscale opacity-70 group-hover:opacity-100 transition-opacity duration-700"
                  src="/landing/merchant.jpg"
                />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
