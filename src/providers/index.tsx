import { PropsWithChildren } from "react";
import QueryProvider from "./query";
import { useScrollUp } from "./useScrollUp";
import { usePreline } from "./usePreline";
import { LazyMotion, domAnimation } from "framer-motion";
import { ToastContainer } from "react-toastify";

export const Providers = (props: PropsWithChildren) => {
  useScrollUp();
  usePreline();
  return (
    <QueryProvider>
      <LazyMotion features={domAnimation}>
        <ToastContainer />
        {props.children}
      </LazyMotion>
    </QueryProvider>
  );
};
