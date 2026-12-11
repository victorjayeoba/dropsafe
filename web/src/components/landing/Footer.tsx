const COLUMNS = [
  {
    title: "Product",
    links: [
      ["/shop", "Shop"],
      ["/rider", "Rider"],
      ["/merchant", "Merchant"],
      ["/redteam", "Red team"],
      ["/dashboard", "Live dashboard"],
    ],
  },
  {
    title: "Docs",
    links: [
      ["/how-it-works", "How it works"],
      ["/security", "Security"],
      ["/proof", "On-chain proof"],
      ["https://github.com/victorjayeoba/dropsafe", "Source code"],
    ],
  },
  {
    title: "Network",
    links: [
      ["https://explorer-test.qday.info", "Aevum explorer"],
      ["https://faucet.qday.info", "Testnet faucet"],
      ["https://discord.gg/bYPhjmrSfK", "Aevum Discord"],
      ["https://dorahacks.io/hackathon/qday/detail", "Builder Challenge"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="z-10 border-white/10 border-t relative">
      <div className="max-w-7xl sm:px-6 lg:px-8 mr-auto ml-auto pt-16 pr-4 pb-8 pl-4">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
          <div className="col-span-2 lg:col-span-2">
            <a
              href="/"
              className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight text-white mb-6"
            >
              <img src="/brand/mark.svg" alt="" width={28} height={28} />
              <span>
                Drop<span className="text-[#F97316]">Safe</span>
              </span>
            </a>
            <p className="text-[#A3A3A3] text-[14px] max-w-sm font-light leading-[24px]">
              Pay-on-delivery escrow for AI shopping agents. Money moves only
              when the parcel arrives. Built on QDay Aevum.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://github.com/victorjayeoba/dropsafe"
                aria-label="GitHub"
                className="text-[#A3A3A3] hover:text-[#FFFFFF] transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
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
              </a>
            </div>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-[#FFFFFF] font-medium text-[14px] mb-4">
                {col.title}
              </h3>
              <ul className="space-y-3">
                {col.links.map(([href, label]) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="text-[#A3A3A3] hover:text-[#FFFFFF] text-[14px] transition-colors font-light"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
          <span className="text-[14px] font-light text-[#A3A3A3]">
            © 2026 DropSafe. Built by Victor Jayeoba.
          </span>
          <div className="flex items-center gap-2 text-[14px] text-[#A3A3A3] font-light">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            <a
              href="https://explorer-test.qday.info"
              className="hover:text-[#FFFFFF] transition-colors"
            >
              Running on Aevum testnet
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
