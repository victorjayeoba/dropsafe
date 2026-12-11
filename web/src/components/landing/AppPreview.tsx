export default function AppPreview() {
  return (
    <div className="group sm:mt-0 z-10 mt-16 relative">
      <section className="z-10 bg-gradient-to-b from-white/10 via-white/5 to-transparent w-full max-w-[1600px] rounded-[24px] mt-24 mr-auto ml-auto pt-[1px] pr-[1px] pb-[1px] pl-[1px] relative shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.8)]">
        <div className="overflow-hidden backdrop-blur-[64px] bg-[rgba(15,15,15,0.95)] w-full rounded-[23px] relative shadow-[inset_0px_1px_1px_0px_rgba(255,255,255,0.1),inset_0px_-2px_4px_0px_rgba(0,0,0,0.9)]">
          {/* Background Texture */}
          <img
            src="/landing/de723b43-ec61-46e0-a345-81332b3f4857_1600w.webp"
            alt=""
            className="absolute inset-0 w-full h-full object-cover grayscale opacity-15 transition-transform duration-[15000ms] ease-out group-hover:scale-110 pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/95 via-[#000000]/80 to-transparent pointer-events-none" />
          {/* Sidebar */}
          <nav
            className="hidden sm:flex flex-col z-10 w-16 border-white/5 border-r py-6 px-2 absolute top-0 bottom-0 left-0 bg-[rgba(15,15,15,0.6)] backdrop-blur-[64px] items-center justify-between"
            aria-label="Primary"
          >
            <div className="flex flex-col gap-4 items-center w-full">
              <button
                type="button"
                className="h-10 w-10 rounded-[8px] bg-[#F97316]/10 border border-[#F97316]/30 text-[#F97316] flex items-center justify-center transition-all"
                title="Overview"
                aria-label="Overview"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-layout-grid"
                >
                  <rect width="7" height="7" x="3" y="3" rx="1" />
                  <rect width="7" height="7" x="14" y="3" rx="1" />
                  <rect width="7" height="7" x="14" y="14" rx="1" />
                  <rect width="7" height="7" x="3" y="14" rx="1" />
                </svg>
              </button>
              <div className="h-px w-8 bg-white/10 my-2" />
              <button
                type="button"
                className="h-10 w-10 rounded-[8px] border border-transparent hover:border-white/10 hover:bg-white/5 text-[#A3A3A3] hover:text-[#FFFFFF] flex items-center justify-center transition-all"
                title="Search"
                aria-label="Search"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-search"
                >
                  <path d="m21 21-4.34-4.34" />
                  <circle cx="11" cy="11" r="8" />
                </svg>
              </button>{" "}
              <button
                type="button"
                className="h-10 w-10 rounded-[8px] border border-transparent hover:border-white/10 hover:bg-white/5 text-[#A3A3A3] hover:text-[#FFFFFF] flex items-center justify-center transition-all"
                title="Shop"
                aria-label="Shop"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-map"
                >
                  <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
                  <path d="M15 5.764v15" />
                  <path d="M9 3.236v15" />
                </svg>
              </button>{" "}
              <button
                type="button"
                className="h-10 w-10 rounded-[8px] border border-transparent hover:border-white/10 hover:bg-white/5 text-[#A3A3A3] hover:text-[#FFFFFF] flex items-center justify-center transition-all"
                title="Orders"
                aria-label="Orders"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-list-checks"
                >
                  <path d="M13 5h8" />
                  <path d="M13 12h8" />
                  <path d="M13 19h8" />
                  <path d="m3 17 2 2 4-4" />
                  <path d="m3 7 2 2 4-4" />
                </svg>
              </button>{" "}
              <button
                type="button"
                className="h-10 w-10 rounded-[8px] border border-transparent hover:border-white/10 hover:bg-white/5 text-[#A3A3A3] hover:text-[#FFFFFF] flex items-center justify-center transition-all"
                title="Riders"
                aria-label="Riders"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-users"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <circle cx="9" cy="7" r="4" />
                </svg>
              </button>{" "}
              <button
                type="button"
                className="h-10 w-10 rounded-[8px] border border-transparent hover:border-white/10 hover:bg-white/5 text-[#A3A3A3] hover:text-[#FFFFFF] flex items-center justify-center transition-all"
                title="Docs"
                aria-label="Docs"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-file-text"
                >
                  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                  <path d="M10 9H8" />
                  <path d="M16 13H8" />
                  <path d="M16 17H8" />
                </svg>
              </button>
            </div>
            <div className="flex flex-col gap-4 items-center w-full">
              <button
                type="button"
                className="h-10 w-10 rounded-[8px] border border-transparent hover:border-white/10 hover:bg-white/5 text-[#A3A3A3] hover:text-[#FFFFFF] flex items-center justify-center transition-all"
                title="Settings"
                aria-label="Settings"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-settings-2"
                >
                  <path d="M14 17H5" />
                  <path d="M19 7h-9" />
                  <circle cx="17" cy="17" r="3" />
                  <circle cx="7" cy="7" r="3" />
                </svg>
              </button>{" "}
              <button
                type="button"
                className="h-10 w-10 rounded-[8px] border border-transparent hover:border-white/10 hover:bg-white/5 text-[#A3A3A3] hover:text-[#FFFFFF] flex items-center justify-center transition-all"
                title="Help"
                aria-label="Help"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-help-circle"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                  <path d="M12 17h.01" />
                </svg>
              </button>
            </div>
          </nav>
          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 z-10 sm:pl-16 w-full relative">
            {/* Left: Sprint Timeline */}
            <div className="sm:p-6 lg:p-6 p-6">
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h2 className="text-3xl sm:text-4xl text-[#FFFFFF] font-medium tracking-tight uppercase font-sans">
                    Order 7F2A · Wireless earbuds
                  </h2>
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-[8px] w-fit">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
                    <span className="text-[#A3A3A3] text-[12px] font-light leading-[19.5px] uppercase font-sans">
                      Escrow
                    </span>
                  </div>
                </div>
                <div className="space-y-6 mt-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="mt-1.5 h-2 w-2 rounded-full bg-[#F97316]" />
                      <p className="text-[#A3A3A3] text-[12px] font-light leading-[19.5px] uppercase font-sans">
                        Locked{" "}
                        <a
                          href="/shop"
                          className="text-[#FFFFFF] hover:text-[#F97316] underline underline-offset-4 decoration-white/20 transition-colors"
                        >
                          24.00 tUSD8
                        </a>{" "}
                        in escrow
                      </p>
                    </div>
                    <div className="ml-5 pl-5 border-l border-white/10 space-y-4">
                      <div className="flex items-center gap-3 text-[#A3A3A3]">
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
                          className="lucide lucide-check-circle text-[#F97316]"
                        >
                          <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                          <path d="m9 11 3 3L22 4" />
                        </svg>
                        <p className="text-[12px] font-light leading-[19.5px] uppercase font-sans">
                          Shopping agent stayed inside its mandate
                        </p>
                      </div>
                      <div className="flex items-center gap-3 text-[#A3A3A3]">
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
                          className="lucide lucide-users text-[#F97316]"
                        >
                          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                          <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                          <circle cx="9" cy="7" r="4" />
                        </svg>
                        <p className="text-[12px] font-light leading-[19.5px] uppercase font-sans">
                          Payee confirmed: Northwind Goods
                        </p>
                      </div>
                      <div className="flex items-center gap-3 text-[#F97316]">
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
                          className="lucide lucide-arrow-right"
                        >
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                        <p className="text-[12px] font-light leading-[19.5px] uppercase font-sans text-[#A3A3A3]">
                          Dispatch agent assigned rider Tomas
                        </p>
                      </div>
                    </div>
                  </div>
                  {/* Team integrations */}
                  <div className="relative space-y-3 border-t border-white/10 pt-6">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="flex flex-1 gap-4 border border-white/10 bg-[rgba(15,15,15,0.9)] rounded-[16px] p-4 shadow-[inset_0px_1px_1px_0px_rgba(255,255,255,0.05),inset_0px_-1px_2px_0px_rgba(0,0,0,0.8)] backdrop-blur-[24px] items-center group hover:bg-white/10 transition-all">
                        <div className="h-10 w-10 rounded-[8px] border border-white/10 bg-white/5 flex items-center justify-center text-[#FFFFFF]">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-github"
                          >
                            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                            <path d="M9 18c-4.51 2-5-2-7-2" />
                          </svg>
                        </div>
                        <div className="min-w-0">
                          <p className="text-[#FFFFFF] text-[16px] font-normal leading-[24px] uppercase font-sans">
                            Buyer
                          </p>
                          <p className="text-[#A3A3A3] text-[12px] font-light leading-[19.5px] uppercase mt-1 font-sans">
                            Paid 24.00 tUSD8
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-1 gap-4 border border-white/10 bg-[rgba(15,15,15,0.9)] rounded-[16px] p-4 shadow-[inset_0px_1px_1px_0px_rgba(255,255,255,0.05),inset_0px_-1px_2px_0px_rgba(0,0,0,0.8)] backdrop-blur-[24px] items-center group hover:bg-white/10 transition-all">
                        <div className="h-10 w-10 rounded-[8px] border border-white/10 bg-[#000000] flex items-center justify-center text-[#A3A3A3] group-hover:text-[#FFFFFF] transition-colors">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="luc 0 1 8.5 2H12v7H8.5A3.5 3.5 5 5.5z"
                          >
                            <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
                            <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z" />
                            <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
                            <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
                          </svg>
                        </div>
                        <div className="min-w-0">
                          <p className="text-[#FFFFFF] text-[16px] font-normal leading-[24px] uppercase font-sans">
                            Rider
                          </p>
                          <p className="text-[#A3A3A3] text-[12px] font-light leading-[19.5px] uppercase mt-1 group-hover:text-[#FFFFFF] transition-colors font-sans">
                            At the door
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Feature list */}
                  <div className="space-y-4 pt-6 border-t border-white/10">
                    <h3 className="text-2xl text-[#FFFFFF] font-medium tracking-tight uppercase font-sans">
                      Delivery
                    </h3>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between px-5 py-4 rounded-[8px] border border-white/10 bg-[#000000] hover:bg-white/5 transition-colors group">
                        <div className="flex items-center gap-4">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-zap text-[#F97316]"
                          >
                            <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
                          </svg>
                          <p className="text-[#A3A3A3] group-hover:text-[#FFFFFF] transition-colors text-[12px] font-light leading-[19.5px] uppercase truncate font-sans">
                            Rider enters the delivery code
                          </p>
                        </div>
                        <span className="text-[#A3A3A3] text-[12px] font-light leading-[19.5px] uppercase bg-white/5 px-2 py-1 rounded-[4px] border border-white/10 font-sans">
                          Waiting
                        </span>
                      </div>
                      <div className="flex items-center justify-between px-5 py-4 rounded-[8px] border border-white/10 bg-[#000000] hover:bg-white/5 transition-colors group">
                        <div className="flex items-center gap-4">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-activity text-[#A3A3A3] group-hover:text-[#F97316] transition-colors"
                          >
                            <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
                          </svg>
                          <p className="text-[#A3A3A3] group-hover:text-[#FFFFFF] transition-colors text-[12px] font-light leading-[19.5px] uppercase truncate font-sans">
                            Escrow pays the merchant
                          </p>
                        </div>
                        <span className="text-[#A3A3A3] text-[12px] font-light leading-[19.5px] uppercase font-sans">
                          After the code
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Right: Sprint Planning */}
            <div className="lg:border-t-0 lg:border-l border-white/10 border-t pr-4 pl-4 relative">
              <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-[#F97316]/30 to-transparent hidden lg:block" />
              <div className="sm:p-6 lg:p-6 pt-6 pr-6 pb-6 pl-6 space-y-6">
                {/* Sprint header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      className="p-2.5 rounded-[8px] border border-white/10 bg-white/5 hover:bg-white/10 text-[#A3A3A3] hover:text-[#FFFFFF] transition-colors"
                      type="button"
                      aria-label="Previous order"
                      data-nav="prev"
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
                        className="lucide lucide-chevron-left"
                      >
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                    </button>{" "}
                    <button
                      className="p-2.5 rounded-[8px] border border-white/10 bg-white/5 hover:bg-white/10 text-[#A3A3A3] hover:text-[#FFFFFF] transition-colors"
                      type="button"
                      aria-label="Next order"
                      data-nav="next"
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
                        className="lucide lucide-chevron-right"
                      >
                        <path d="m9 18 6-6-6-6" className="" />
                      </svg>
                    </button>
                  </div>
                  <h3
                    className="text-3xl text-[#FFFFFF] font-medium tracking-tight uppercase font-sans"
                    id="sprint-label"
                  >
                    Today
                  </h3>
                  <button
                    className="p-2.5 rounded-[8px] bg-[#FFFFFF] hover:opacity-80 text-[#A3A3A3] transition-colors"
                    type="button"
                    id="add-task-btn"
                    aria-label="New order"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-plus"
                    >
                      <path d="M5 12h14" />
                      <path d="M12 5v14" />
                    </svg>
                  </button>
                </div>
                {/* Progress overview */}
                <div className="border border-white/10 bg-[rgba(15,15,15,0.9)] shadow-[inset_0px_1px_1px_0px_rgba(255,255,255,0.05),inset_0px_-1px_2px_0px_rgba(0,0,0,0.8)] rounded-[16px] p-6 backdrop-blur-[24px]">
                  <div className="flex items-center justify-between mb-6">
                    <h4 className="text-[16px] font-normal leading-[24px] uppercase text-[#A3A3A3] font-sans">
                      Orders
                    </h4>
                    <div className="flex items-center gap-2 px-2 py-1 bg-white/5 border border-white/10 rounded-[4px]">
                      <span className="text-[#A3A3A3] text-[12px] font-light leading-[19.5px] uppercase font-sans">
                        12 OF 16 DELIVERED
                      </span>
                    </div>
                  </div>
                  <div className="relative h-1.5 bg-[#000000] border border-white/10 rounded-full overflow-hidden mb-6">
                    <div
                      className="absolute inset-y-0 left-0 bg-[#F97316]"
                      style={{ width: "75%" }}
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="rounded-[8px] border border-white/10 bg-white/5 p-4 flex flex-col items-center justify-center hover:bg-white/10 transition-colors">
                      <div className="text-3xl text-[#FFFFFF] font-medium tracking-tight font-sans">
                        12
                      </div>
                      <div className="text-[12px] text-[#A3A3A3] font-light leading-[19.5px] uppercase mt-2 font-sans">
                        Delivered
                      </div>
                    </div>
                    <div className="rounded-[8px] border border-white/10 bg-[#000000] p-4 flex flex-col items-center justify-center hover:bg-white/5 transition-colors">
                      <div className="text-3xl text-[#FFFFFF] font-medium tracking-tight font-sans">
                        3
                      </div>
                      <div className="text-[12px] text-[#A3A3A3] font-light leading-[19.5px] uppercase mt-2 font-sans">
                        In transit
                      </div>
                    </div>
                    <div className="rounded-[8px] border border-white/10 bg-[#000000] p-4 flex flex-col items-center justify-center hover:bg-white/5 transition-colors">
                      <div className="text-3xl text-[#A3A3A3] font-medium tracking-tight font-sans">
                        1
                      </div>
                      <div className="text-[12px] text-[#A3A3A3] font-light leading-[19.5px] uppercase mt-2 font-sans">
                        Refunded
                      </div>
                    </div>
                  </div>
                </div>
                {/* Team tasks */}
                <div className="border border-white/10 bg-[rgba(15,15,15,0.9)] shadow-[inset_0px_1px_1px_0px_rgba(255,255,255,0.05),inset_0px_-1px_2px_0px_rgba(0,0,0,0.8)] rounded-[16px] p-6 backdrop-blur-[24px]">
                  <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
                    <h4 className="text-[16px] font-normal leading-[24px] uppercase text-[#A3A3A3] font-sans">
                      Who can move money
                    </h4>
                    <div className="flex items-center gap-2">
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
                        className="lucide lucide-users text-[#F97316]"
                      >
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                        <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                        <circle cx="9" cy="7" r="4" />
                      </svg>{" "}
                      <span className="text-[#A3A3A3] text-[12px] font-light leading-[19.5px] uppercase font-sans">
                        3 agents
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-4 px-4 py-3 rounded-[8px] border border-white/10 bg-[#000000] hover:border-white/20 transition-colors group">
                      <div className="w-8 h-8 rounded-[4px] flex items-center justify-center text-[12px] font-light text-[#FFFFFF] border border-white/10 bg-white/5 font-sans">
                        SA
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[12px] font-normal leading-[19.5px] text-[#FFFFFF] uppercase truncate font-sans">
                          Shopping agent
                        </p>
                        <p className="text-[12px] font-light leading-[19.5px] text-[#A3A3A3] uppercase mt-1 truncate font-sans">
                          Pays approved merchants only
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                      </div>
                    </div>
                    <div className="flex items-center gap-4 px-4 py-3 rounded-[8px] border border-white/10 bg-[#000000] hover:border-white/20 transition-colors group">
                      <div className="w-8 h-8 rounded-[4px] flex items-center justify-center text-[12px] font-light text-[#FFFFFF] border border-white/10 bg-[#000000] group-hover:bg-white/5 transition-colors font-sans">
                        DA
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[12px] font-normal leading-[19.5px] text-[#FFFFFF] uppercase truncate font-sans">
                          Dispatch agent
                        </p>
                        <p className="text-[12px] font-light leading-[19.5px] text-[#A3A3A3] uppercase mt-1 truncate group-hover:text-[#FFFFFF] transition-colors font-sans">
                          Assigns riders, never pays
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#A3A3A3] group-hover:bg-[#F97316] transition-all" />
                      </div>
                    </div>
                    <div className="flex items-center gap-4 px-4 py-3 rounded-[8px] border border-white/10 bg-[#000000] hover:border-white/20 transition-colors group opacity-70 hover:opacity-100">
                      <div className="w-8 h-8 rounded-[4px] flex items-center justify-center text-[12px] font-light text-[#FFFFFF] border border-white/10 bg-[#000000] font-sans">
                        SU
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[12px] font-normal leading-[19.5px] text-[#FFFFFF] uppercase truncate font-sans">
                          Support agent
                        </p>
                        <p className="text-[12px] font-light leading-[19.5px] text-[#A3A3A3] uppercase mt-1 truncate font-sans">
                          Refunds go to the payer only
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 pt-6 flex flex-col sm:flex-row items-center justify-between border-t border-white/10 gap-3">
                    <button
                      className="w-full sm:w-auto justify-center text-[16px] font-normal leading-[24px] text-[#A3A3A3] hover:text-[#FFFFFF] bg-transparent rounded-none p-0 border-0 inline-flex items-center gap-2 uppercase transition-colors font-sans"
                      type="button"
                    >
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
                        className="lucide lucide-download"
                      >
                        <path d="M12 15V3" />
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <path d="m7 10 5 5 5-5" />
                      </svg>{" "}
                      View on explorer
                    </button>{" "}
                    <button
                      className="w-full sm:w-auto justify-center text-[16px] font-normal leading-[24px] text-[#A3A3A3] bg-[#FFFFFF] hover:opacity-80 px-[10px] py-[10px] rounded-[8px] border border-white/10 inline-flex items-center gap-2 uppercase transition-colors font-sans"
                      type="button"
                    >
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
                        className="lucide lucide-bar-chart-3"
                      >
                        <path d="M3 3v16a2 2 0 0 0 2 2h16" />
                        <path d="M18 17V9" />
                        <path d="M13 17V5" />
                        <path d="M8 17v-3" />
                      </svg>{" "}
                      Open red team
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
