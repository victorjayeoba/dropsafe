import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import Integrations from "@/components/landing/Integrations";
import Cta from "@/components/landing/Cta";
import Testimonials from "@/components/landing/Testimonials";
import Deploy from "@/components/landing/Deploy";
import UnicornScene from "@/components/landing/UnicornScene";

export default function Home() {
  return (
    <>
      <div className="gradient-blur">
        <div />
        <div />
        <div />
        <div />
        <div />
        <div />
      </div>
      <div
        className="aura-background-component -z-10 w-full absolute top-0 h-[830px]"
        data-alpha-mask="80"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent, black 0%, black 80%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent, black 0%, black 80%, transparent)",
        }}
      >
        <UnicornScene className="absolute w-full h-full left-0 top-0 -z-10" />
      </div>
      <div
        className="pointer-events-none fixed overflow-hidden top-0 right-0 bottom-0 left-0"
        style={{ visibility: "hidden" }}
      >
        <div className="-top-32 -translate-x-1/2 opacity-40 w-[1100px] h-[1100px] rounded-full absolute left-1/2 blur-3xl" />
        <div className="opacity-30 w-[700px] h-[700px] rounded-full absolute right-0 bottom-0 blur-3xl translate-x-1/3 translate-y-1/3" />
      </div>
      <Hero />
      <Features />
      <Integrations />
      <Cta />
      <Testimonials />
      <Deploy />
    </>
  );
}
