import { isRouteErrorResponse, useRouteError } from 'react-router-dom';
import Chapters from './components/Chapters';
import Contact from './components/Contact';
import { Marquee } from './components/Marquee';
import Masonry from './components/Masonry';
import Numbers from './components/Stats';
import Team from './components/Team';
import Vision from './components/Vision';
import LatestActivities from './components/LatestActivities';
import { Reveal } from '@/components/motion';
import Hero from './components/hero';

function LandingPage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Vision />
      <Numbers />
      <LatestActivities />
      <Team />
      <Masonry />
      <Chapters />
      <div className="max-w-[75rem] px-4 py-12 sm:px-6 lg:px-8 mx-auto">
        <Reveal className="max-w-xl mx-auto mb-10">
          <div className="text-center">
            <span className="eyebrow">Find us</span>
            <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl dark:text-white">
              Based at INSAT, Tunis
            </h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Drop by the Student Branch office. We'd love to meet you.
            </p>
          </div>
        </Reveal>
        <Reveal>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6386.042146056181!2d10.187460001337307!3d36.84197136062557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd353f5b04ecad%3A0xca198eb19f6b148c!2sIEEE%20INSAT%20Student%20Branch!5e0!3m2!1sen!2stn!4v1701467665755!5m2!1sen!2stn"
            className={
              'rounded-3xl mx-auto w-full aspect-video max-w-[70rem] ring-1 ring-black/5 shadow-xl dark:ring-white/10'
            }
            allowFullScreen={true}
            loading="lazy"
            title={'IEEE INSAT Student Branch Location'}
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </Reveal>
      </div>
      <Contact />
    </>
  );
}

export { LandingPage as Component };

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
