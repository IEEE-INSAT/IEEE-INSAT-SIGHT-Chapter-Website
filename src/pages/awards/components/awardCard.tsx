import { getContentfulImageUrl } from "@/utils/contentful";
import { AwardFields } from "../types";

export const AwardCard = ({ award }: { award: AwardFields }) => {
  return (
    <>
      <div className="group block rounded-xl h-fit">
        <div className="relative rounded-xl overflow-hidden  drop-shadow-xl w-full aspect-[1.41/1] ">
          <img
            className="w-full object-cover rounded-xl"
            alt="Image Description"
            src={getContentfulImageUrl(
              award.certificate.fields.file?.url as string,
              "webp",
              300,
              300
            )}
          />
        </div>
        <h3 className="mt-2 text-lg font-medium text-gray-800 group-hover:text-blue-600 dark:text-gray-300 dark:group-hover:text-white">
          {award.awardName}
        </h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          {award.description}
        </p>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          {award.date}
        </p>
      </div>
    </>
  );
};
