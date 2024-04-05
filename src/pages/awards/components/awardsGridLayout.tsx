import { PropsWithChildren } from "react";

export const AwardsGridLayout = (props: PropsWithChildren) => (
  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
    {props.children}
  </div>
);
