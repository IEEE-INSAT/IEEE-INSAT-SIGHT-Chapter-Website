import { GoogleFormIframe } from '@/components/layout/googleFormIframe';
import { isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { SITE } from '@/config/site';
import { m } from 'motion/react';
import { SplitWords } from '@/components/motion';
import { EASE_OUT } from '@/components/motion/easing';

const JoinUsPage = () => {
  return (
    <GoogleFormIframe formUrl={SITE.joinFormUrl}>
      <div className="max-w-2xl mx-auto text-center mb-10 mt-4">
        <h1 className="font-extrabold text-gray-900 dark:text-white text-4xl md:text-6xl">
          <SplitWords text="Join SIGHT" delay={0.05} />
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
          Want to put your skills to work for your community? Fill in the form below and we'll be in
          touch.
        </m.p>
      </div>
    </GoogleFormIframe>
  );
};

export { JoinUsPage as Component };

export function ErrorBoundary() {
  const error = useRouteError();
  return isRouteErrorResponse(error) ? (
    <h1>
      {error.status} {error.statusText}
    </h1>
  ) : (
    <h1>{JSON.stringify(error)}</h1>
  );
}
