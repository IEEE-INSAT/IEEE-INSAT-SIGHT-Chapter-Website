import { PropsWithChildren, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { HSStaticMethods } from "preline/preline";
import QueryProvider from "./query";

export const Providers = (props: PropsWithChildren) => {
  const location = useLocation();

  useEffect(() => {
    // @ts-ignore
    HSStaticMethods.autoInit();
  }, [location.pathname]);
  return <QueryProvider>{props.children}</QueryProvider>;
};
