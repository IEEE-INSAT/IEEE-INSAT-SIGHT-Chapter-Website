"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { m } from "framer-motion";
import { cn } from "@/utils/cn";
import { cld } from "@/utils/cloudinary";
import { AdvancedImage } from "@cloudinary/react";

export const StickyScroll = ({
  content,
  contentClassName,
}: {
  content: {
    title: string;
    description: string;
    date: string;
    content?: React.ReactNode;
  }[];
  contentClassName?: string;
}) => {
  const [activeCard, setActiveCard] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const listner = useMemo(
    () =>
      function () {
        if (ref.current) {
          const { top, height, bottom } = ref.current.getBoundingClientRect();
          if (top > 0) {
            const approx = window.innerHeight / 2 - top;
            if (approx < 0) {
              setActiveCard(0);
              return;
            }
            const h = height / content.length;
            const index = Math.floor(approx / h);
            setActiveCard(index);
            return;
          }

          if (bottom < 0) {
            setActiveCard(content.length - 1);
            return;
          }
          const approx = window.innerHeight / 2 - top;
          const h = height / content.length;
          const index = Math.floor(approx / h);
          if (index >= content.length) {
            setActiveCard(content.length - 1);
            return;
          }

          setActiveCard(index);
        }
      },
    [ref, content.length]
  );
  useEffect(() => {
    listner();
    window.addEventListener("scroll", listner);
    return () => {
      window.removeEventListener("scroll", listner);
    };
  }, [ref,listner]);
  return (
    <m.div
      className="h-fit w-full overflow-y-clip flex justify-center lg:space-x-10 rounded-md lg:px-10"
      ref={ref}
      style={{
        scrollbarWidth: "none",
        // backgroundImage: `url(${cld
        //   .image("kdhuqgngrtjng8wm3122")

        //   .toURL()})`,
        // // make the background image cover the whole screen
        // backgroundRepeat: "no-repeat",
        // backgroundSize: "cover",
        // backgroundPosition: "center",
      }}
    >
      <AdvancedImage
        cldImg={cld.image("kdhuqgngrtjng8wm3122").format("webp")}
        alt="bg"
        className="w-full absolute top-0 left-0 h-full -z-50"
      ></AdvancedImage>
      <div className="div flex items-start px-4">
        <div className="max-w-3xl ">
          {content.map((item, index) => (
            <div key={item.title + index} className="my-20 flex gap-x-3">
              <div className="relative last:after:hidden after:absolute after:top-7 after:bottom-0 after:start-3.5 after:w-px after:-translate-x-[0.5px] after:bg-gray-200 dark:after:bg-gray-700">
                <div className="relative z-10 size-7 flex justify-center items-center">
                  <div className="size-2 rounded-full bg-gray-400 dark:bg-gray-600" />
                </div>
              </div>

              <div className="grow pt-0.5 pb-8">
                <m.h3
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: activeCard === index ? 1 : 0.3,
                  }}
                  className="text-md mb-1 font-black uppercase  bg-clip-text bg-gradient-to-l from-blue-600 to-violet-500 text-transparent dark:from-blue-400 dark:to-violet-400"
                >
                  {item.date}
                </m.h3>
                <m.h2
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: activeCard === index ? 1 : 0.3,
                  }}
                  className="text-2xl font-bold text-slate-100"
                >
                  {item.title}
                </m.h2>

                <m.p
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: activeCard === index ? 1 : 0.3,
                  }}
                  className="text-kg text-slate-300 max-w-xl mt-10"
                >
                  {item.description}
                </m.p>
              </div>
            </div>
          ))}
          <div className="h-20" />
        </div>
      </div>

      <m.div
        className={cn(
          "hidden lg:block h-64 w-[30rem] rounded-md sticky top-[calc(50%-7.5rem)] overflow-hidden bg-slate-800",
          contentClassName
        )}
      >
        <AnimatePresence>
          <m.div
            key={activeCard}
            initial="initial"
            exit={"out"}
            className="h-full w-full absolute top-0 left-0 "
            animate={"in"}
            variants={{
              initial: {
                opacity: 0,
              },
              in: {
                opacity: 1,
              },
              out: {
                opacity: 0,
              },
            }}
            transition={{
              type: "just",
              ease: "linear",
              duration: 0.2,
            }}
          >
            {content[activeCard].content ?? null}
          </m.div>
        </AnimatePresence>
      </m.div>
    </m.div>
  );
};
