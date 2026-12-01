import { EventFields } from '../types';

import { documentToPlainTextString } from '@contentful/rich-text-plain-text-renderer';
import { Link } from 'react-router-dom';
import { getContentfulImageUrl } from '@/utils/contentful';

export const EventCard = (props: { event: EventFields; id: string }) => {
  return (
    <Link
      className="card group w-full flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-sight-400 hover:shadow-xl hover:shadow-sight-600/5 transition-all"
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
            'webp',
            400,
            400,
          )}
          alt={props.event.coverImage.fields.title as string}
          className="size-full absolute top-0 start-0 object-cover"
        />
      </div>
      <div className="max-w-full">
        <div className="p-4 flex flex-col h-full sm:p-6 w-full">
          <div className="mb-3 hidden sm:flex gap-2 w-full flex-wrap">
            {props.event.tags.slice(0, 5).map(tag => (
              <p
                key={tag}
                className="inline-flex items-center gap-1.5 py-1 px-2.5 rounded-full text-xs font-medium bg-ieee-50 text-ieee-800 ring-1 ring-ieee-600/10 dark:bg-ieee-400/10 dark:text-ieee-200 dark:ring-ieee-400/20"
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
