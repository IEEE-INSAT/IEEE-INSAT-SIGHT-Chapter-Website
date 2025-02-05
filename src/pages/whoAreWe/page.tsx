import { ContentPageLayout } from "@/components/layout/contentPageLayout";
import { cld } from "@/utils/cloudinary";
import { cn } from "@/utils/cn";
import { AdvancedImage } from "@cloudinary/react";
import { ReactNode } from "react";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";

interface AboutEntity {
  imgId: string;
  title: string;
  description: string;
  link: string;
  logoId: string;
  id: string;
}

const aboutEntities: AboutEntity[] = [
  {
    title: "INSAT: National Institute of Applied Science and Technology",
    description:
      "The National Institute of Applied Science and Technology (INSAT) is a Tunisian engineering school located in Tunis. It is one of the most prestigious engineering schools in Tunisia. INSAT is a public institution of higher education and scientific research. It is a member of the University of Carthage.",
    imgId: "u4wsa5owfj1jvxllj7ln",
    link: "https://insat.rnu.tn/",
    logoId: "wjmsh0yp3fv1uf1b8hxh",
    id: "insat",
  },
  {
    imgId: "vnx6irqvqqvldpc83qgz",
    title: "IEEE Tunisia Section",
    description:
      "Founded in 2008, the IEEE Tunisia Section is dedicated to spreading IEEE initiatives throughout Tunisia. This is achieved through educational and technical programs, networking opportunities, and the advancement of technology and its applications to address humanitarian challenges. The section actively supports chapters, special interest groups, student activities, and student awards. IEEE has firmly established its presence in the Tunisian engineering community, with over 43 Student Branches located across various engineering schools, faculties, and universities.",
    link: "https://ieee.tn/",
    logoId: "nnkdldlmt4fhfozuozbm",
    id: "ieee-tunisia-section",
  },
  {
    title: "IEEE Region 8",
    description:
      "IEEE Region 8 is the third largest region in IEEE. It comprises Europe, Middle East, and Africa. The region has 56 sections, 220+ student branches, and 1000+ student branch chapters. Region 8 is a vibrant region with a rich history of IEEE activities. It is home to many IEEE members, volunteers, and student members.",
    imgId: "emld8invotzu36dlboyf",
    link: "https://ieeer8.org/",
    logoId: "ccyfd67bbh42eb3ivmmh",
    id: "ieee-region-8",
  },
  {
    title: "IEEE: Institute of Electrical and Electronics Engineers",
    description:
      "IEEE is the world's largest technical professional organization dedicated to advancing technology for the benefit of humanity. IEEE and its members inspire a global community to innovate for a better tomorrow through its highly cited publications, conferences, technology standards, and professional and educational activities. IEEE is the trusted “voice” for engineering, computing, and technology information around the globe.",
    imgId: "gzv0uooekp6uuhqivih7",
    link: "https://ieee.org/",
    logoId: "wwdoovscwdipofq0l4vp",
    id: "ieee",
  },
];

const WhoAreWePage = () => {
  const className =
    "font-bold py-px px-2 rounded-lg text-nowrap transition-all hover:brightness-[90%] cursor-pointer ";
  const BaseSpan = (props: {
    children: ReactNode;
    className?: string;
    id: string;
  }) => {
    return (
      <span
        onClick={() => {
          document
            .querySelector(`#${props.id}`)
            ?.scrollIntoView({ behavior: "smooth", block: "center" });
        }}
        className={cn(className, props.className)}
      >
        {props.children}
      </span>
    );
  };
  const IEEESpan = (
    <BaseSpan id="ieee" className="bg-blue-600 text-white">
      IEEE
    </BaseSpan>
  );
  const INSATSpan = (
    <BaseSpan id="insat" className="bg-rose-700 text-white">
      INSAT
    </BaseSpan>
  );
  const TunisiaSection = (
    <BaseSpan id="ieee-tunisia-section" className="bg-amber-600 text-white">
      IEEE Tunisia Section
    </BaseSpan>
  );
  const Region8 = (
    <BaseSpan id="ieee-region-8" className="bg-cyan-600 text-white">
      IEEE Region 8
    </BaseSpan>
  );

  return (
    <ContentPageLayout
      title="Who Are We?"
      description="What is IEEE INSAT Student Branch? Who are we? What do we do? Find out more about us!"
    >
      <div className="flex flex-col gap-3 h-fit items-start p-4">
        <div className="dark:text-slate-200 font-black text-xl sm:text-left">
          Click on highlighted words to learn more
        </div>
        <div className="dark:text-white font-normal text-justify leading-relaxed relative before:w-0.5 before:h-full before:absolute before:-left-2 before:top-0 before:bg-slate-500">
          We are {IEEESpan} {INSATSpan} Student Branch, an energetic community
          devoted to technological advancement. Rooted in the renowned{" "}
          {IEEESpan}, a global force for innovation, we're part of {Region8},
          linking us to a vast network across Europe, Africa, and the Middle
          East. Locally, we're represented by the {TunisiaSection}, fostering
          collaboration and knowledge exchange. {INSATSpan} provides the
          nurturing environment where our ideas flourish into meaningful
          projects. Together, we push boundaries and inspire the next generation
          of innovators.
        </div>
      </div>
      {aboutEntities.map((entity, index) => (
        <Entity key={index} flip={index % 2 === 0} {...entity} />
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
  } & AboutEntity
) => (
  <>
    {/* Testimonials */}
    <div className="relative " id={props.id}>
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 lg:py-16 mx-auto">
        {/* Gradients */}
        {/*<div aria-hidden="true" className="flex absolute start-0 -z-[1]">
          <div className="bg-purple-200 opacity-20 blur-3xl w-[1036px] h-[300px] dark:bg-purple-900 dark:opacity-20" />
        </div>*/}
        {/* End Gradients */}
        {/* Grid */}
        <div className="lg:grid lg:grid-cols-7 lg:gap-8 lg:items-center">
          {/* End Col */}
          <div className="lg:col-span-4">
            {/* Blockquote */}
            <blockquote>
              <AdvancedImage
                cldImg={cld.image(props.logoId)}
                alt="IEEE Tunisia Section"
                className="object-cover w-24 h-auto mb-4 brightness-0 invert"
              />
              <h3 className="text-xl font-extrabold text-gray-800 lg:text-2xl lg:leading-normal dark:text-gray-200">
                {props.title}
              </h3>
              <p className=" text-gray-800 lg:text-lg lg:leading-normal dark:text-gray-200">
                {props.description}
              </p>
            </blockquote>
            <a
              href={props.link}
              target="_blank"
              className="inline-flex items-center gap-x-1 font-medium text-blue-600 dark:text-blue-500 my-2"
            >
              Learn More{" "}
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
            {/* End Blockquote */}
          </div>
          <AdvancedImage
            cldImg={cld.image(props.imgId)}
            alt="IEEE Tunisia Section"
            className={cn(
              "rounded-xl object-cover col-span-3 h-full w-full min-h-60 max-lg:mb-4 ",
              props.flip ? "row-start-1" : ""
            )}
          />
          {/* End Col */}
        </div>
        {/* End Grid */}
      </div>
    </div>
    {/* End Testimonials */}
  </>
);
