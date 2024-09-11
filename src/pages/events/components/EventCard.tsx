import { EventFields } from "../types";

import { documentToPlainTextString } from "@contentful/rich-text-plain-text-renderer";
import { Link } from "react-router-dom";
import { getContentfulImageUrl } from "@/utils/contentful";

export const EventCard = (props: { event: EventFields; id: string }) => {
  return (
    <Link
      className="group w-full flex items-center rounded-xl dark:focus:outline-none dark:focus:ring-1 dark:focus:ring-gray-600 bg-slate-100 dark:bg-slate-800 shadow-xl transition-all"
      to={props.id}
    >
      <style>
        {`
            .group:hover .eventCover{
                transform: perspective(1000px) rotateY(10deg) rotateX(10deg) scale(1.1);
            }
        `}
      </style>
      <div className="eventCover flex-shrink-0 relative rounded-xl overflow-hidden  drop-shadow-xl h-[200px] sm:h-[300px] aspect-[1/1.4] scale-105 group-hover:scale-110 transition-transform duration-500">
        <img
          src={getContentfulImageUrl(
            props.event.coverImage.fields.file?.url as string,
            "webp",
            400,
            400
          )}
          alt={props.event.coverImage.fields.title as string}
          className="size-full absolute top-0 start-0 object-cover"
        />
      </div>
      <div className="max-w-full">
        <div className="p-4 flex flex-col h-full sm:p-6 w-full">
          <div className="mb-3 hidden sm:flex gap-2 w-full flex-wrap">
            {props.event.tags.slice(0, 5).map((tag) => (
              <p
                key={tag}
                className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-md text-xs font-medium bg-white text-gray-800 dark:bg-gray-800 dark:text-gray-200"
              >
                {tag}
              </p>
            ))}
          </div>
          <h3 className="text-md sm:text-2xl font-semibold dark:text-white opacity-75 group-hover:opacity-100 transition-all line-clamp-3">
            {props.event.title}
          </h3>
          <p className="text-xs sm:text-base font-extralight text-gray-600 dark:text-gray-400 line-clamp-1">
            {props.event.subtitle}
          </p>
          <p className="mt-2 text-xs sm:text-base text-gray-600 dark:text-gray-400 line-clamp-3 sm:line-clamp-4 text-ellipsis">
            {documentToPlainTextString(props.event.body)}
          </p>
        </div>
      </div>
    </Link>
  );
};
