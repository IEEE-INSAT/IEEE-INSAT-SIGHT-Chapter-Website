import { m } from 'motion/react';
import { PropsWithChildren } from 'react';
import { useLocation } from 'react-router-dom';

export const AnimateTransition = (props: PropsWithChildren) => {
  const { pathname } = useLocation();
  return (
    <m.div
      key={pathname}
      initial="initial"
      animate="in"
      variants={pageVariants}
      transition={{
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {props.children}
    </m.div>
  );
};

const pageVariants = {
  initial: {
    opacity: 0,
    y: 12,
  },
  in: {
    opacity: 1,
    y: 0,
  },
  out: {
    opacity: 0,
  },
};
