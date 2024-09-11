import { ActivityFields } from "../types";
import { ChapterFields } from "@/pages/chapters/types";
import { getContentfulImageUrl } from "@/utils/contentful";

export const ActivityCard = ({
  activity,
  chapters,
}: {
  activity: ActivityFields;
  chapters: Map<string, ChapterFields>;
}) => (
  <a
    className="group flex justify-between flex-col h-full border bg-slate-100 dark:bg-slate-900 border-gray-200 hover:border-transparent hover:shadow-lg transition-all duration-300 rounded-xl p-5 dark:border-gray-700 dark:hover:border-transparent dark:hover:shadow-black/[.4] dark:focus:outline-none dark:focus:ring-1 dark:focus:ring-gray-600"
    href={activity.website}
    target="_blank"
  >
    <div>
      {/* <div className="aspect-[16/11] rounded-xl overflow-hidden w-full "> */}
      <div className="relative rounded-xl overflow-hidden  drop-shadow-xl w-full aspect-[16/11] ">
        <img
          className="w-full object-cover h-full"
          alt="Image Description"
          src={getContentfulImageUrl(
            activity.coverImage.fields.file?.url as string,
            "webp",
            800,
            450
          )}
        />
      </div>
      <div className="mb-6 mt-3 space-y-2">
        <p className="font-extralight dark:text-gray-400">
          {activity.date}
          {activity.endDate ? ` - ${activity.endDate}` : ""}
        </p>
        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-300 dark:group-hover:text-white">
          {activity.title}
        </h3>

        <p className=" text-gray-600 dark:text-gray-400">
          {activity.description}
        </p>
        <div className="flex gap-2 w-full flex-wrap">
          {activity.tags.map((tag) => (
            <p
              key={tag}
              className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-md text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
            >
              {tag}
            </p>
          ))}
        </div>
      </div>
    </div>
    <div className="space-y-2">
      {activity.chapters
        .map((chapter) => chapters.get(chapter.sys.id))
        .map((chapter) => (
          <div
            className="mt-auto flex items-center gap-x-3"
            key={chapter?.name}
          >
            <img
              className="size-8 rounded-full"
              src={getContentfulImageUrl(
                chapter?.logo.fields.file?.url as string,
                "webp",
                100,
                100
              )}
              alt={`Logo of ${chapter?.name}`}
            />
            <div>
              <h5 className="text-sm text-gray-800 dark:text-gray-200">
                By {chapter?.name}
              </h5>
            </div>
          </div>
        ))}
    </div>
  </a>
);
