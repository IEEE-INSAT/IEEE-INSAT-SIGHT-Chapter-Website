import { AdvancedImage } from "@cloudinary/react";
import { EventFields } from "../types";
import { cld } from "@/utils/cloudinary";
import { fit } from "@cloudinary/url-gen/actions/resize";
import { documentToPlainTextString } from "@contentful/rich-text-plain-text-renderer";
import { Link } from "react-router-dom";

export const EventCard = (props: { event: EventFields; id: string }) => {
  return (
    <Link
      className="group flex items-center rounded-xl dark:focus:outline-none dark:focus:ring-1 dark:focus:ring-gray-600 bg-slate-800 bg-opacity-65 backdrop-blur-sm drop-shadow-xl transition-all"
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
        <AdvancedImage
          cldImg={cld
            .image(props.event.coverImageId)
            .format("webp")
            .resize(fit().width(1000).height(700))}
          alt="Image Description"
          className="size-full absolute top-0 start-0 object-cover"
        />
      </div>
      <div className="grow">
        <div className="p-4 flex flex-col h-full sm:p-6">
          <div className="mb-3 flex gap-2">
            {props.event.tags.map((tag) => (
              <p
                key={tag}
                className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-md text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
              >
                {tag}
              </p>
            ))}
          </div>
          <h3 className="text-lg sm:text-2xl font-semibold text-white opacity-75 group-hover:opacity-100 transition-all">
            {props.event.title}
          </h3>
          <p className="font-extralight text-gray-400">
            {props.event.subtitle}
          </p>
          <p className="mt-2 text-gray-600 dark:text-gray-400 line-clamp-3 sm:line-clamp-4 text-ellipsis">
            {documentToPlainTextString(props.event.body)}
          </p>
        </div>
      </div>
    </Link>
  );
};
