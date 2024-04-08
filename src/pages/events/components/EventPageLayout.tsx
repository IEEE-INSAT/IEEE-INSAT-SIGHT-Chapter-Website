import { PropsWithChildren } from "react";

export const EventPageLayout = (props: PropsWithChildren) => {
  return (
    <div className="relative max-w-5xl px-4 pt-6 lg:pt-10 pb-12 sm:px-6 lg:px-8 mx-auto mb-16">
      {props.children}
    </div>
  );
};
