import Image from "next/image";
import { ToolsMesh } from "@/components/ToolsMesh";
import heroPhoto from "@/photos/hero-photo-cropped.png";

export function Hero() {
  const headline = (
    <h1 className="font-display text-[2rem] font-semibold leading-[1.15] tracking-tight text-text sm:text-[2.5rem] lg:text-[2.25rem] xl:text-[2.75rem]">
      I build <span className="text-highlight font-bold">YOUR</span>{" "}
      in-house tools in{" "}
      <span className="text-platform font-bold">ONE</span> platform.
    </h1>
  );

  return (
    <section id="top" className="mx-auto w-full max-w-[1200px] px-6 pt-6 pb-6 sm:pt-8 sm:pb-8">
      {/* Desktop: three independently positioned objects, matching the
          Canva reference composition. Not a three-column grid — the
          photo, headline, and tools mesh overlap and are placed by
          percentage coordinates within a fixed-aspect-ratio canvas. */}
      <div className="relative hidden lg:block" style={{ aspectRatio: "2048 / 952" }}>
        <div
          className="absolute z-10"
          style={{ left: "6.6%", top: "15%", width: "44%" }}
        >
          <Image
            src={heroPhoto}
            alt="Photo of Hannah Olsson, smiling, with one hand raised palm-up toward the tools diagram"
            priority
            className="h-auto w-full object-contain"
          />
        </div>

        <div className="absolute" style={{ left: "31.5%", top: "5.8%", width: "46%" }}>
          {headline}
        </div>

        <div className="absolute" style={{ left: "48.5%", top: "30%", width: "48%", height: "62%" }}>
          <ToolsMesh />
        </div>
      </div>

      {/* Mobile/tablet: headline first, then photo with a mini "Your
          platform" badge over the pointing hand as a teaser, then the full
          animated mesh below for the payoff. */}
      <div className="flex flex-col items-center gap-10 lg:hidden">
        <div className="w-full text-center sm:text-left">{headline}</div>
        <div className="relative w-full max-w-[420px]">
          <Image
            src={heroPhoto}
            alt="Photo of Hannah Olsson, smiling, with one hand raised palm-up toward the tools diagram"
            priority
            className="w-full object-contain"
          />
          <span
            className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-platform px-3 py-1 text-xs font-bold text-white shadow-md"
            style={{ left: "85%", top: "58%" }}
          >
            Your platform
          </span>
        </div>
        <ToolsMesh />
      </div>

      <a
        href="#case-studies"
        className="mx-auto mt-6 flex w-fit flex-col items-center gap-1 text-sm font-medium text-platform transition-opacity hover:opacity-80 sm:mt-8"
      >
        See my work
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 motion-safe:animate-bounce"
        >
          <path d="M12 4v14M6 13l6 6 6-6" />
        </svg>
      </a>
    </section>
  );
}
