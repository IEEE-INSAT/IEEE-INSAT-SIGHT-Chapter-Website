import { m } from "framer-motion";
import { PropsWithChildren } from "react";
import { useLocation } from "react-router-dom";

export const AnimateTransition = (props: PropsWithChildren) => {
  const { pathname } = useLocation();
  return (
    <m.div
      key={pathname}
      initial="initial"
      animate="in"
      variants={pageVariants}
      transition={{
        type: "tween",
        ease: "linear",
        duration: 0.5,
      }}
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
