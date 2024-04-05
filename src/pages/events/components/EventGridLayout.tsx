import { AuroraBackground } from "@/components/AuroraBackground";
import { PropsWithChildren } from "react";

export const EventGridLayout = (props: PropsWithChildren) => (
  <div className="max-w-[75rem] px-10 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
    <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-32 mt-4 lg:mt-12">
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
    <div className="grid lg:grid-cols-2 gap-12"> {props.children} </div>
  </div>
);
