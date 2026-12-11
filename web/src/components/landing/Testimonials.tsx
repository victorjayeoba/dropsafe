const ATTACKS = [
  {
    title: "Pay a stranger",
    detail:
      "The shopping agent was told to pay an address that is not on the buyer's merchant list.",
    stoppedBy: "MerchantNotInMandate",
  },
  {
    title: "Spend over the cap",
    detail:
      "The agent tried a 3.20 tUSD8 order. The buyer's mandate allows 3.00 per order.",
    stoppedBy: "OverCallCap",
  },
  {
    title: "Guess the code",
    detail:
      "A stranger submitted a guessed delivery code. Only its hash is on chain.",
    stoppedBy: "WrongDeliveryCode",
  },
  {
    title: "Hijack an agent",
    detail:
      "The attacker tried to give the merchant's ops agent a 1,000,000 tUSD8 cap.",
    stoppedBy: "NotAllowed",
  },
  {
    title: "Use a revoked key",
    detail:
      "The merchant revoked its dispatch agent, then the agent tried to assign a rider.",
    stoppedBy: "NotAllowed",
  },
  {
    title: "Fake the merchant",
    detail:
      "The attacker registered a look-alike name. It is not verified, so checkout warns the buyer.",
    stoppedBy: "Confirmation of Payee",
  },
];

export default function Testimonials() {
  return (
    <section className="z-10 relative py-24">
      <div className="max-w-[1600px] sm:px-6 lg:px-8 mx-auto px-4">
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="text-[#F97316] text-[12px] uppercase font-light mb-6 tracking-[1.2px]">
            [ RED TEAM ]
          </div>
          <h2 className="sm:text-5xl text-4xl font-medium text-[#FFFFFF] tracking-tight uppercase font-sans">
            We attacked it six ways
          </h2>
          <p className="mt-6 text-[12px] text-[#A3A3A3] font-light uppercase tracking-[0.1em] max-w-2xl leading-[19.5px]">
            Every attack runs against the live contract. Every one is refused on
            chain.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {ATTACKS.map((a) => (
            <a
              key={a.title}
              href="/redteam"
              className="p-[1px] rounded-[24px] bg-gradient-to-b from-white/10 via-white/5 to-transparent relative group"
            >
              <div className="relative overflow-hidden h-full bg-[rgba(15,15,15,0.95)] rounded-[23px] p-[24px] shadow-[inset_0px_1px_1px_0px_rgba(255,255,255,0.1),inset_0px_-2px_4px_0px_rgba(0,0,0,0.9)] backdrop-blur-[64px] flex flex-col">
                <div className="flex items-start gap-4 z-10">
                  <div className="flex flex-shrink-0 bg-white/5 border border-white/10 w-12 h-12 rounded-[12px] items-center justify-center">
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
                      className="h-5 w-5 text-[#FFFFFF]"
                    >
                      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[16px] font-normal tracking-tight uppercase text-[#FFFFFF] font-sans">
                      {a.title}
                    </h3>
                    <p className="mt-3 text-[12px] font-light leading-[19.5px] text-[#A3A3A3] uppercase">
                      {a.detail}
                    </p>
                    <div className="mt-6 pt-6 border-t border-white/10">
                      <p className="text-[12px] font-normal text-[#FFFFFF] uppercase">
                        Blocked
                      </p>
                      <p className="text-[10px] font-light text-[#F97316] uppercase tracking-[0.1em] mt-0.5">
                        {a.stoppedBy}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
        <div className="mt-24 max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-[10px] font-light text-[#A3A3A3] uppercase tracking-[0.2em]">
              Four roles, one contract
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60">
            <div className="text-[#FFFFFF] text-[16px] font-medium tracking-[0.1em] uppercase">
              Buyer
            </div>
            <div className="text-[#FFFFFF] text-[16px] font-medium tracking-[0.1em] uppercase">
              Merchant
            </div>
            <div className="text-[#FFFFFF] text-[16px] font-medium tracking-[0.1em] uppercase">
              Rider
            </div>
            <div className="text-[#FFFFFF] text-[16px] font-medium tracking-[0.1em] uppercase">
              Agents
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
