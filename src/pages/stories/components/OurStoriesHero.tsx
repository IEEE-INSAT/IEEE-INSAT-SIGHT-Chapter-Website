import { Gradients } from "@/pages/landing/components/hero";

export function OurStoriesHero() {
  return (
    <>
      <div className="h-[30rem] w-full absolute top-0 left-0 bg-grid-slate-300/[0.1] antialiased bg"></div>
      <div className="h-[25rem] w-full rounded-md flex md:items-center md:justify-center   relative ">
        <style>
          {`.bg{
          -webkit-mask-image:-webkit-gradient(linear, left top, left bottom,
          from(rgba(0,0,1)),color-stop(0%, rgba(0,0,1)) , to(rgba(0,0,0,0)))}`}
        </style>
        {/* <Spotlight className="-top-40 left-0 md:left-60 md:-top-20 " /> */}
        <Gradients></Gradients>
        <div className=" p-4 max-w-7xl  mx-auto relative z-10  w-full pt-20 md:pt-0">
          <h1 className="text-4xl md:text-6xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-200 bg-opacity-50">
            Stories <br /> that defined who we are
          </h1>
          <p className="mt-4 font-normal text-base text-neutral-300 max-w-lg text-center mx-auto">
            Our student branch has grown signficantly over the years. It's
            always good to look back and see how far we've come.
          </p>
        </div>
      </div>
    </>
  );
}
