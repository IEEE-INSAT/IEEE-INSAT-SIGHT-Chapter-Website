import { AuroraBackground } from "@/components/AuroraBackground";
import { PropsWithChildren } from "react";

export const EventGridLayout = (props: PropsWithChildren) => (
  <div className="max-w-[75rem] px-10 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
    <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-32 mt-4 lg:mt-12">
      {/* <Spotlight fill="#581c87" /> */}
      <AuroraBackground className="absolute top-0 left-0 w-full -z-10">
        <div />
      </AuroraBackground>
      <h2 className=" font-bold md:leading-tight dark:text-white text-3xl md:text-6xl text-white text-center">
        Our Main Events
      </h2>
      <p className="mt-1 text-gray-600 dark:text-gray-400">
        Discover Our Signature Annual Events: Celebrating Innovation and
        Tradition with IEEE INSAT Student Branch
      </p>
    </div>
    <div className="grid sm:grid-cols-2 gap-12"> {props.children} </div>
  </div>
);
type SpotlightProps = {
  className?: string;
  fill?: string;
  flip?: boolean;
};

export const Spotlight = ({ className, fill, flip }: SpotlightProps) => {
  return (
    <svg
      className={`animate-spotlight pointer-events-none absolute -z-10  w-[138%] lg:w-[84%] opacity-0 h-screen overflow-hidden"   ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 3787 2842"
      fill="none"
    >
      <g filter="url(#filter)">
        <ellipse
          cx="1924.71"
          cy="273.501"
          rx="1924.71"
          ry="273.501"
          transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
          fill={fill || "white"}
          fillOpacity="0.21"
        ></ellipse>
      </g>
      <defs>
        <filter
          id="filter"
          x="0.860352"
          y="0.838989"
          width="3785.16"
          height="2840.26"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          ></feBlend>
          <feGaussianBlur
            stdDeviation="151"
            result="effect1_foregroundBlur_1065_8"
          ></feGaussianBlur>
        </filter>
      </defs>
    </svg>
  );
};
