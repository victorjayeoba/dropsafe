import Link from "next/link";
import Spotlight from "./Spotlight";

export default function Features() {
  return (
    <section className="overflow-hidden bg-[#0F0F0F] w-full pt-24 pb-24 relative">
      {/* Grid backdrop lines */}
      <div className="absolute inset-0 pointer-events-none flex justify-center w-full max-w-[1600px] mx-auto z-0">
        <div className="h-full w-full border-x border-white/5 relative flex justify-between">
          <div className="h-full w-px bg-white/5 absolute left-1/3 hidden lg:block" />
          <div className="h-full w-px bg-white/5 absolute right-1/3 hidden lg:block" />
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
        <div className="flex flex-col items-center text-center mb-24">
          <div className="text-[#F97316] text-[12px] uppercase font-light mb-6 tracking-[1.2px] font-sans">
            [ HOW IT PROTECTS YOU ]
          </div>
          <h2 className="text-5xl sm:text-6xl text-[#FFFFFF] tracking-tight font-medium uppercase font-sans">
            Commerce your agent cannot get wrong
          </h2>
          <p className="mt-6 text-[#A3A3A3] text-[12px] uppercase font-light tracking-[0.1em] max-w-2xl leading-[19.5px] font-sans">
            The contract holds the money, checks who gets paid, and limits what
            every agent key can do. The AI never holds the funds.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 */}
          <Spotlight className="flashlight-card p-[1px] rounded-[24px] bg-gradient-to-b from-white/10 via-white/5 to-transparent shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.8)] relative group h-full">
            {/* Border Glow */}
            <div className="absolute inset-0 rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none overflow-hidden z-0">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.3), transparent 40%)",
                }}
              />
            </div>
            <div className="h-full rounded-[23px] bg-[rgba(15,15,15,0.95)] overflow-hidden relative shadow-[inset_0px_1px_1px_0px_rgba(255,255,255,0.1),inset_0px_-2px_4px_0px_rgba(0,0,0,0.9)] flex flex-col p-[24px] backdrop-blur-[64px] z-10">
              <img
                src="/landing/f3bdbcbe-2888-4441-b281-4cd36a0f1baf_800w.webp"
                alt="Roadmap Texture"
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-15 transition-transform duration-[15000ms] ease-out group-hover:scale-110 pointer-events-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/95 via-[#000000]/80 to-transparent pointer-events-none" />
              {/* Background Glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(800px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.08), transparent 40%)",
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
                    className="lucide lucide-map text-[#F97316]"
                  >
                    <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
                    <path d="M15 5.764v15" />
                    <path d="M9 3.236v15" />
                  </svg>
                  <div className="flex items-center gap-2 px-2 py-1 bg-white/5 border border-white/10 rounded-[4px]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#F97316] shadow-[0_0_8px_#F97316]" />
                    <span className="text-[#A3A3A3] text-[10px] tracking-[1.2px] uppercase font-sans">
                      Escrow
                    </span>
                  </div>
                </div>
                <h3 className="text-[16px] text-[#FFFFFF] font-normal leading-[24px] uppercase mb-2 font-sans">
                  Pay on delivery
                </h3>
                <p className="text-[#A3A3A3] text-[12px] uppercase font-light leading-[19.5px] mb-8 flex-grow font-sans">
                  tUSD8 is locked when you order and released only when the
                  rider enters the one-time code at your door.
                </p>
                <div className="flex flex-col gap-4 mt-auto border-t border-white/10 pt-6">
                  <span className="text-[10px] tracking-[1.2px] text-[#A3A3A3] uppercase font-sans">
                    Example: a 10.00 tUSD8 order
                  </span>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] tracking-[1.2px] text-[#A3A3A3] uppercase font-sans">
                      Locked at checkout
                    </span>
                    <span className="text-[12px] font-sans text-[#FFFFFF]">
                      10.00
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] tracking-[1.2px] text-[#A3A3A3] uppercase font-sans">
                      Rider fee, set by the merchant
                    </span>
                    <span className="text-[12px] font-sans text-[#FFFFFF]">
                      1.50
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] tracking-[1.2px] text-[#A3A3A3] uppercase font-sans">
                      Platform fee, 1%
                    </span>
                    <span className="text-[12px] font-sans text-[#FFFFFF]">
                      0.10
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] tracking-[1.2px] text-[#A3A3A3] uppercase font-sans">
                      Merchant gets
                    </span>
                    <span className="text-[12px] font-sans text-[#F97316]">
                      8.40
                    </span>
                  </div>
                  <p className="text-[11px] leading-[17px] text-[#737373] font-sans">
                    All three are paid in the same transaction as the code. No
                    code by the deadline, and anyone can refund the buyer.
                  </p>
                  <Link
                    href="/how-it-works"
                    className="w-full py-[10px] rounded-[8px] border border-white/10 bg-[#FFFFFF] text-[#0F0F0F] hover:bg-white/90 transition-colors uppercase text-[14px] font-normal flex items-center justify-center font-sans"
                  >
                    See the flow
                  </Link>
                </div>
              </div>
            </div>
          </Spotlight>
          {/* Card 2 */}
          <Spotlight className="flashlight-card p-[1px] rounded-[24px] bg-gradient-to-b from-white/10 via-white/5 to-transparent shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.8)] relative group h-full mt-0 lg:-mt-6 lg:mb-6">
            {/* Border Glow */}
            <div className="absolute inset-0 rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none overflow-hidden z-0">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.3), transparent 40%)",
                }}
              />
            </div>
            <div className="h-full rounded-[23px] bg-[rgba(15,15,15,0.95)] overflow-hidden relative shadow-[inset_0px_1px_1px_0px_rgba(255,255,255,0.1),inset_0px_-2px_4px_0px_rgba(0,0,0,0.9)] flex flex-col p-[24px] backdrop-blur-[64px] z-10">
              <img
                src="/landing/c95f7d32-72bb-4f19-aaa8-215f6abe141c_800w.jpg"
                alt="Scoped keys"
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-20 transition-transform duration-[15000ms] ease-out group-hover:scale-110 pointer-events-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/95 via-[#000000]/80 to-transparent pointer-events-none" />
              {/* Background Glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(800px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.08), transparent 40%)",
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
                    className="lucide lucide-cpu text-[#F97316]"
                  >
                    <rect width="16" height="16" x="4" y="4" rx="2" />
                    <path d="M9 9h6v6H9z" />
                    <path d="M9 1v3" />
                    <path d="M15 1v3" />
                    <path d="M9 20v3" />
                    <path d="M15 20v3" />
                    <path d="M20 9h3" />
                    <path d="M20 14h3" />
                    <path d="M1 9h3" />
                    <path d="M1 14h3" />
                  </svg>
                  <div className="flex items-center gap-2 px-2 py-1 bg-white/5 border border-white/10 rounded-[4px]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#F97316] shadow-[0_0_8px_#F97316] animate-pulse" />
                    <span className="text-[#A3A3A3] text-[10px] tracking-[1.2px] uppercase font-sans">
                      Scoped keys
                    </span>
                  </div>
                </div>
                <h3 className="text-[16px] text-[#FFFFFF] font-normal leading-[24px] uppercase mb-2 font-sans">
                  Agents with limits
                </h3>
                <p className="text-[#A3A3A3] text-[12px] uppercase font-light leading-[19.5px] mb-8 flex-grow font-sans">
                  Shopping, dispatch and support agents each get a key that can
                  only do its one job.
                </p>
                <div className="flex flex-col gap-4 mt-auto border-t border-white/10 pt-6">
                  <span className="text-[10px] tracking-[1.2px] text-[#A3A3A3] uppercase font-sans">
                    The demo shopping agent&apos;s key
                  </span>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] tracking-[1.2px] text-[#A3A3A3] uppercase font-sans">
                      Belongs to
                    </span>
                    <span className="text-[12px] font-sans text-[#FFFFFF]">
                      Ada, the buyer
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] tracking-[1.2px] text-[#A3A3A3] uppercase font-sans">
                      Can pay
                    </span>
                    <span className="text-[12px] font-sans text-[#FFFFFF]">
                      Northwind, Kite
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] tracking-[1.2px] text-[#A3A3A3] uppercase font-sans">
                      Max per order
                    </span>
                    <span className="text-[12px] font-sans text-[#FFFFFF]">
                      3 tUSD8
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] tracking-[1.2px] text-[#A3A3A3] uppercase font-sans">
                      Max per day
                    </span>
                    <span className="text-[12px] font-sans text-[#FFFFFF]">
                      6 tUSD8
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] tracking-[1.2px] text-[#A3A3A3] uppercase font-sans">
                      Expires
                    </span>
                    <span className="text-[12px] font-sans text-[#FFFFFF]">
                      in 30 days
                    </span>
                  </div>
                  <p className="text-[11px] leading-[17px] text-[#737373] font-sans">
                    Ada can revoke it in one click. The contract checks every
                    limit, so a tricked agent hits a wall, not your wallet.
                  </p>
                  <Link
                    href="/redteam"
                    className="w-full py-[10px] rounded-[8px] border border-white/10 bg-[#FFFFFF] text-[#0F0F0F] hover:bg-white/90 transition-colors uppercase text-[14px] font-normal flex items-center justify-center font-sans"
                  >
                    Try to break it
                  </Link>
                </div>
              </div>
            </div>
          </Spotlight>
          {/* Card 3 */}
          <Spotlight className="flashlight-card p-[1px] rounded-[24px] bg-gradient-to-b from-white/10 via-white/5 to-transparent shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.8)] relative group h-full">
            {/* Border Glow */}
            <div className="absolute inset-0 rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none overflow-hidden z-0">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.3), transparent 40%)",
                }}
              />
            </div>
            <div className="h-full rounded-[23px] bg-[rgba(15,15,15,0.95)] overflow-hidden relative shadow-[inset_0px_1px_1px_0px_rgba(255,255,255,0.1),inset_0px_-2px_4px_0px_rgba(0,0,0,0.9)] flex flex-col p-[24px] backdrop-blur-[64px] z-10">
              <img
                src="/landing/8aa0d98a-387e-492b-9bea-7172f4ea0c1a_800w.webp"
                alt="Real-time Sync"
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-15 transition-transform duration-[15000ms] ease-out group-hover:scale-110 pointer-events-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/95 via-[#000000]/80 to-transparent pointer-events-none" />
              {/* Background Glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(800px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.08), transparent 40%)",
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
                    className="lucide lucide-radio text-[#A3A3A3]"
                  >
                    <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" />
                    <path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" />
                    <circle cx="12" cy="12" r="2" />
                    <path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5" />
                    <path d="M19.1 4.9C23 8.8 23 15.2 19.1 19.1" />
                  </svg>
                  <div className="flex items-center gap-2 px-2 py-1 bg-white/5 border border-white/10 rounded-[4px]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#A3A3A3]" />
                    <span className="text-[#A3A3A3] text-[10px] tracking-[1.2px] uppercase font-sans">
                      Works offline
                    </span>
                  </div>
                </div>
                <h3 className="text-[16px] text-[#FFFFFF] font-normal leading-[24px] uppercase mb-2 font-sans">
                  Works without signal
                </h3>
                <p className="text-[#A3A3A3] text-[12px] uppercase font-light leading-[19.5px] mb-8 flex-grow font-sans">
                  Riders often lose signal at the door. The delivery still
                  counts.
                </p>
                <div className="flex flex-col gap-4 mt-auto border-t border-white/10 pt-6">
                  <span className="text-[10px] tracking-[1.2px] text-[#A3A3A3] uppercase font-sans">
                    At a door with no signal
                  </span>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 shrink-0 rounded-[4px] flex items-center justify-center text-[11px] text-[#FFFFFF] border border-white/10 bg-white/5 font-sans">
                      1
                    </div>
                    <span className="text-[12px] leading-[18px] text-[#D4D4D4] font-sans">
                      The rider types the buyer's code.
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 shrink-0 rounded-[4px] flex items-center justify-center text-[11px] text-[#FFFFFF] border border-white/10 bg-white/5 font-sans">
                      2
                    </div>
                    <span className="text-[12px] leading-[18px] text-[#D4D4D4] font-sans">
                      The phone saves it. Nothing is lost.
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 shrink-0 rounded-[4px] flex items-center justify-center text-[11px] text-[#FFFFFF] border border-white/10 bg-white/5 font-sans">
                      3
                    </div>
                    <span className="text-[12px] leading-[18px] text-[#D4D4D4] font-sans">
                      Signal comes back and the code goes to the contract.
                      Everyone is paid.
                    </span>
                  </div>
                  <p className="text-[11px] leading-[17px] text-[#737373] font-sans">
                    The code is checked on-chain, so a wrong one never pays out,
                    online or offline.
                  </p>
                  <Link
                    href="/rider"
                    className="w-full py-[10px] rounded-[8px] border border-white/10 bg-[#FFFFFF] text-[#0F0F0F] hover:bg-white/90 transition-colors uppercase text-[14px] font-normal flex items-center justify-center font-sans"
                  >
                    Open the rider app
                  </Link>
                </div>
              </div>
            </div>
          </Spotlight>
        </div>
      </div>
    </section>
  );
}
