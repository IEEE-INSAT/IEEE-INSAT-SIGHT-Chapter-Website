import { ContentPageLayout } from '@/components/layout/contentPageLayout';
import { cld } from '@/utils/cloudinary';
import { cn } from '@/utils/cn';
import { AdvancedImage } from '@cloudinary/react';
import { ReactNode } from 'react';
import { isRouteErrorResponse, useRouteError } from 'react-router-dom';
import sightLogo from '@/assets/sight.png';
import { SITE } from '@/config/site';

interface AboutEntity {
  title: string;
  description: string;
  link: string;
  id: string;
  /** Cloudinary ids */
  imgId?: string;
  logoId?: string;
  /** Local asset used instead of a Cloudinary image */
  localImg?: string;
}

const aboutEntities: AboutEntity[] = [
  {
    title: 'IEEE SIGHT: Special Interest Group on Humanitarian Technology',
    description:
      'IEEE SIGHT is a global network of IEEE members and volunteers who partner with underserved communities and local organizations to leverage technology for sustainable development. SIGHT groups identify local needs, apply their technical skills to address them, and work hand in hand with the people who will use the solutions so they last.',
    link: SITE.links.sightGlobal,
    localImg: sightLogo,
    id: 'sight',
  },
  {
    title: 'IEEE INSAT Student Branch',
    description:
      'Founded in 2013, the IEEE INSAT Student Branch brings together IEEE student members at INSAT. SIGHT INSAT was created within it in 2024 and works alongside its technical chapters (Computer Society, Robotics & Automation, EMBS, Power & Energy, Industry Applications) and its Women in Engineering affinity group.',
    link: SITE.links.studentBranch,
    imgId: 'u4wsa5owfj1jvxllj7ln',
    id: 'insat-sb',
  },
  {
    imgId: 'vnx6irqvqqvldpc83qgz',
    title: 'IEEE Tunisia Section',
    description:
      'Founded in 2008, the IEEE Tunisia Section is dedicated to spreading IEEE initiatives throughout Tunisia through educational and technical programs, networking opportunities, and the advancement of technology and its applications to address humanitarian challenges. The section supports chapters, special interest groups, student activities and awards across more than 43 Student Branches.',
    link: 'https://ieee.tn/',
    logoId: 'nnkdldlmt4fhfozuozbm',
    id: 'ieee-tunisia-section',
  },
  {
    title: 'IEEE: Institute of Electrical and Electronics Engineers',
    description:
      "IEEE is the world's largest technical professional organization dedicated to advancing technology for the benefit of humanity. Through its publications, conferences, standards, and professional and educational activities, IEEE and its members inspire a global community to innovate for a better tomorrow.",
    imgId: 'gzv0uooekp6uuhqivih7',
    link: 'https://ieee.org/',
    logoId: 'wwdoovscwdipofq0l4vp',
    id: 'ieee',
  },
];

const WhoAreWePage = () => {
  const className =
    'font-bold py-px px-2 rounded-lg text-nowrap transition-all hover:brightness-[90%] cursor-pointer ';
  const BaseSpan = (props: { children: ReactNode; className?: string; id: string }) => {
    return (
      <span
        onClick={() => {
          document
            .querySelector(`#${props.id}`)
            ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }}
        className={cn(className, props.className)}
      >
        {props.children}
      </span>
    );
  };
  const SightSpan = (
    <BaseSpan id="sight" className="bg-sight-600 text-white">
      IEEE SIGHT
    </BaseSpan>
  );
  const IEEESpan = (
    <BaseSpan id="ieee" className="bg-ieee-600 text-white">
      IEEE
    </BaseSpan>
  );
  const SBSpan = (
    <BaseSpan id="insat-sb" className="bg-ieee-900 text-white dark:bg-ieee-800">
      IEEE INSAT Student Branch
    </BaseSpan>
  );
  const TunisiaSection = (
    <BaseSpan id="ieee-tunisia-section" className="bg-sight-800 text-white">
      IEEE Tunisia Section
    </BaseSpan>
  );

  return (
    <ContentPageLayout
      title="Who We Are"
      description="What is IEEE SIGHT INSAT, what do we do, and where do we fit in the IEEE family?"
    >
      <div className="card flex flex-col gap-3 h-fit items-start p-6 sm:p-8">
        <div className="text-sight-700 dark:text-sight-400 font-semibold text-sm uppercase tracking-wider">
          Click on highlighted words to learn more
        </div>
        <div className="text-gray-800 dark:text-gray-200 font-normal text-lg leading-loose">
          We are the {SightSpan} group of the {SBSpan}: students who believe engineering should
          serve people first. As part of {IEEESpan}, the world&apos;s largest technical professional
          organization, we join a global network of humanitarian technology groups working on
          health, energy, education, water and disaster resilience. Locally, we are supported by the{' '}
          {TunisiaSection}, and we partner with schools, NGOs and communities around us to turn
          ideas into projects that make a lasting difference.
        </div>
      </div>
      {aboutEntities.map((entity, index) => (
        <Entity key={entity.id} flip={index % 2 === 0} {...entity} />
      ))}
    </ContentPageLayout>
  );
};

export { WhoAreWePage as Component };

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

const Entity = (
  props: {
    flip?: boolean;
  } & AboutEntity,
) => (
  <div className="relative scroll-mt-32" id={props.id}>
    <div className="w-full px-1 py-12 lg:py-16 mx-auto">
      <div className="lg:grid lg:grid-cols-7 lg:gap-10 lg:items-center">
        <div className="lg:col-span-4">
          <blockquote>
            {props.logoId && (
              <AdvancedImage
                cldImg={cld.image(props.logoId)}
                alt={`${props.title} logo`}
                className="object-cover w-24 h-auto mb-4 brightness-0 dark:invert"
              />
            )}
            <h3 className="text-xl font-extrabold text-gray-900 lg:text-2xl lg:leading-normal dark:text-gray-100">
              {props.title}
            </h3>
            <p className="mt-2 text-gray-700 lg:text-lg lg:leading-relaxed dark:text-gray-300">
              {props.description}
            </p>
          </blockquote>
          <a
            href={props.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-x-1 font-semibold text-sight-600 hover:text-sight-700 dark:text-sight-400 dark:hover:text-sight-300 my-3"
          >
            Learn More
            <svg
              className="flex-shrink-0 w-4 h-4 transition ease-in-out group-hover:translate-x-1"
              xmlns="http://www.w3.org/2000/svg"
              width={24}
              height={24}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </a>
        </div>
        {props.localImg ? (
          <div
            className={cn(
              'col-span-3 max-lg:mb-6 flex items-center justify-center rounded-3xl bg-white p-8 min-h-60 ring-1 ring-black/5 shadow-xl shadow-sight-600/5',
              props.flip ? 'row-start-1' : '',
            )}
          >
            <img src={props.localImg} alt={props.title} className="w-full h-40 object-cover" />
          </div>
        ) : (
          props.imgId && (
            <AdvancedImage
              cldImg={cld.image(props.imgId)}
              alt={props.title}
              className={cn(
                'rounded-3xl object-cover col-span-3 h-full w-full min-h-60 max-lg:mb-6 ring-1 ring-black/5 shadow-xl dark:ring-white/10',
                props.flip ? 'row-start-1' : '',
              )}
            />
          )
        )}
      </div>
    </div>
  </div>
);
