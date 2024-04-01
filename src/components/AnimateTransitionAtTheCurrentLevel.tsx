import { m } from "framer-motion";
import { PropsWithChildren } from "react";
import { useLocation, useMatches } from "react-router-dom";

export const AnimateTransitionAtTheCurrentLevel = (
  props: PropsWithChildren<{ level: number }>
) => {
  const { pathname } = useLocation();
  return (
    <m.div
      key={pathname}
      initial="initial"
      animate="in"
      variants={pageVariants}
      transition={pageTransition}
    >
      {props.children}
    </m.div>
  );
};

const pageVariants = {
  initial: {
    opacity: 0,
  },
  in: {
    opacity: 1,
  },
  out: {
    opacity: 0,
  },
};

const pageTransition = {
  type: "tween",
  ease: "linear",
  duration: 0.2,
};
