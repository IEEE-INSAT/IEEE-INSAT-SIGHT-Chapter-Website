import { AuroraBackground } from "@/components/AuroraBackground";
import { PropsWithChildren } from "react";

export const ActivitiesPageLayout = (props: PropsWithChildren) => {
  return (
    <div className="max-w-[75rem] px-10 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
      <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-32 mt-4 lg:mt-12">
        <AuroraBackground className="absolute top-0 left-0 w-full -z-10">
          <div />
        </AuroraBackground>
        <h2 className=" font-bold md:leading-tight dark:text-white text-3xl md:text-6xl text-white text-center">
          Our Activities
        </h2>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          This is where we showcase our activities and events. Stay tuned for
          more updates!
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {props.children}
      </div>
    </div>
  );
};
