import { HSStaticMethods } from "preline/preline";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const usePreline = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // @ts-ignore
    HSStaticMethods.autoInit();
  }, [pathname]);
};
