import { PropsWithChildren } from "react";
import QueryProvider from "./query";
import { useScrollUp } from "./useScrollUp";
import { usePreline } from "./usePreline";

export const Providers = (props: PropsWithChildren) => {
  useScrollUp();
  usePreline();
  return <QueryProvider>{props.children}</QueryProvider>;
};
