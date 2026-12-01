import { AuroraBackground } from '@/components/AuroraBackground';
import { PropsWithChildren } from 'react';
import { m } from 'motion/react';
import { SplitWords } from '@/components/motion';
import { EASE_OUT } from '@/components/motion/easing';

export const ContentPageLayout = (
  props: PropsWithChildren<{
    title: string;
    description: string;
  }>,
) => {
  return (
    <div className="max-w-[75rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
      <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-32 mt-4 lg:mt-12">
        <AuroraBackground className="absolute top-0 left-0 w-full -z-10">
          <div />
        </AuroraBackground>
        <h1 className="font-extrabold md:leading-tight text-gray-900 dark:text-white text-4xl md:text-6xl text-center">
          <SplitWords text={props.title} delay={0.05} />
        </h1>
        <m.div
          aria-hidden="true"
          className="mx-auto mt-5 h-1 w-16 origin-left rounded-full bg-gradient-to-r from-ieee-600 to-sight-500"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.35, ease: EASE_OUT }}
        />
        <m.p
          className="mt-5 text-lg text-gray-600 dark:text-gray-400"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: EASE_OUT }}
        >
          {props.description}
        </m.p>
      </div>
      <div className="w-full">{props.children}</div>
    </div>
  );
};
