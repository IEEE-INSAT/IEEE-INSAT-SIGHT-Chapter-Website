import { PropsWithChildren } from "react";
import { SideBar } from "./SideBar";
import { TracingBeam } from "@/components/TracingBeam";

export const EventPageLayout = (props: PropsWithChildren) => {
  return (
    <div className="max-w-5xl px-4 pt-6 lg:pt-10 pb-12 sm:px-6 lg:px-8 mx-auto mb-16">
      {/* <div className="grid lg:grid-cols-3 gap-y-8 lg:gap-y-0 lg:gap-x-6"> */}
      {/* <div className="lg:col-span-2"> */}
      <TracingBeam className="px-6">{props.children}</TracingBeam>
      {/* </div>: */}
      {/* <div className="lg:col-span-1 lg:w-full lg:h-full lg:bg-gradient-to-r lg:from-gray-50 lg:via-transparent lg:to-transparent dark:from-slate-800">
          <div className="sticky top-0 start-0 py-8 lg:ps-8">
            {/* Avatar Media */}
      {/* <SideBar />
          </div> */}
      {/* </div> */}
      {/* </div> */}
    </div>
  );
};
