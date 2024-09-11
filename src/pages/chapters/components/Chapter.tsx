import { TeamFields } from "@/pages/landing/types";
import { ChapterFields } from "../types";
import { getContentfulImageUrl } from "@/utils/contentful";
import { TeamMember } from "@/pages/landing/components/Team";
import {
  FacebookIcon,
  IconWrapper,
  InstagramIcon,
  WebsiteIcon,
} from "@/pages/events/components/EventHeader";
const ChapterHeader = (props: { chapter: ChapterFields }) => {
  return (
    <>
      <div className="w-full py-8 lg:pe-8 space-y-5 lg:space-y-8 mb-8 max-md:text-center">
        <div className="flex flex-col-reverse items-center md:flex-row gap-5">
          <div className="space-y-3 w-full">
            <div className="space-y-1">
              <p className="font-medium text-slate-600 dark:text-slate-400 max-md:text-center">
                Since {props.chapter.year}
              </p>
              <h1 className="text-2xl max-md:text-center font-bold lg:text-4xl dark:text-white">
                {props.chapter.name}
              </h1>
            </div>
            <p className="text-slate-600 dark:text-slate-400 max-md:text-center font-normal text-md line-clamp-3 text-ellipsis">
              {props.chapter.description}
            </p>
            <div className="flex items-center max-md:justify-center gap-x-1">
              <div className="flex flex-row">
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
          </div>
          <img
            src={getContentfulImageUrl(
              props.chapter.logo.fields.file?.url as string,
              "webp",
              600,
              600
            )}
            alt={props.chapter.logo.fields.title as string}
            className="aspect-square w-48 object-cover rounded-full"
          />
        </div>
      </div>
    </>
  );
};

export const Chapter = (props: {
  chpater: ChapterFields;
  team: TeamFields[];
}) => {
  console.log(props);
  return (
    <div>
      <div className="dark:text-white">
        <ChapterHeader chapter={props.chpater} />
      </div>
      <div className="dark:text-slate-100 font-semibold text-xl text-center mt-3 mb-2">
        Executive Committee
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12">
        {props.team.map((teamMember) => (
          <TeamMember member={teamMember} />
        ))}
      </div>
    </div>
  );
};
