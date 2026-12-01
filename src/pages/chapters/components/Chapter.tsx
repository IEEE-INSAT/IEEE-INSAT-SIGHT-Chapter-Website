import { ChapterFields } from '../types';
import { getContentfulImageUrl } from '@/utils/contentful';
import { Officer } from '@/data/types';
import { OfficerCard } from '@/components/OfficerCard';
import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import {
  FacebookIcon,
  IconWrapper,
  InstagramIcon,
  WebsiteIcon,
} from '@/pages/events/components/EventHeader';

const ChapterHeader = (props: { chapter: ChapterFields }) => (
  <div className="w-full py-8 lg:pe-8 space-y-5 lg:space-y-8 max-md:text-center">
    <div className="flex flex-col-reverse items-center md:flex-row gap-6">
      <div className="space-y-3 w-full">
        <div className="space-y-1">
          <p className="font-medium text-sight-700 dark:text-sight-400 max-md:text-center">
            Since {props.chapter.year}
          </p>
          <h2 className="text-2xl max-md:text-center font-bold lg:text-3xl dark:text-white">
            {props.chapter.name}
          </h2>
        </div>
        <p className="text-gray-600 dark:text-gray-400 max-md:text-center text-md">
          {props.chapter.description}
        </p>
        <div className="flex items-center max-md:justify-center gap-x-1">
          <IconWrapper url={props.chapter.website}>
            <WebsiteIcon />
          </IconWrapper>
          {props.chapter.facebook && (
            <IconWrapper url={props.chapter.facebook}>
              <FacebookIcon />
            </IconWrapper>
          )}
          {props.chapter.instagram && (
            <IconWrapper url={props.chapter.instagram}>
              <InstagramIcon />
            </IconWrapper>
          )}
        </div>
      </div>
      {props.chapter.logo?.fields?.file?.url && (
        <img
          src={getContentfulImageUrl(
            props.chapter.logo.fields.file.url as string,
            'webp',
            600,
            600,
          )}
          alt={props.chapter.logo.fields.title as string}
          className="aspect-square w-36 shrink-0 object-cover rounded-full ring-4 ring-sight-100 transition-transform duration-500 hover:rotate-6 dark:ring-sight-400/20"
        />
      )}
    </div>
  </div>
);

export const Chapter = (props: {
  chapter?: ChapterFields;
  officers: Officer[];
  photos?: Map<string, string>;
  photoKey: (name: string) => string;
}) => (
  <div>
    {props.chapter && (
      <Reveal className="card px-6 sm:px-10 mb-12 dark:text-white">
        <ChapterHeader chapter={props.chapter} />
      </Reveal>
    )}
    <Reveal>
      <h2 className="text-gray-900 dark:text-slate-100 font-bold text-2xl text-center mb-8">
        Executive Committee
      </h2>
    </Reveal>
    <Stagger className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
      {props.officers.map(officer => (
        <StaggerItem key={officer.name}>
          <OfficerCard officer={officer} photo={props.photos?.get(props.photoKey(officer.name))} />
        </StaggerItem>
      ))}
    </Stagger>
  </div>
);
