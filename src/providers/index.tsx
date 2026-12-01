import { PropsWithChildren } from 'react';
import QueryProvider from './query';
import { useScrollUp } from './useScrollUp';
import { usePreline } from './usePreline';
import { LazyMotion, MotionConfig, domMax } from 'motion/react';
import { ToastContainer } from 'react-toastify';

export const Providers = (props: PropsWithChildren) => {
  useScrollUp();
  usePreline();
  return (
    <QueryProvider>
      {/* domMax enables layout animations (filter pills, timeline reflow) */}
      <LazyMotion features={domMax}>
        <MotionConfig reducedMotion="user">
          <ToastContainer />
          {props.children}
        </MotionConfig>
      </LazyMotion>
    </QueryProvider>
  );
};
