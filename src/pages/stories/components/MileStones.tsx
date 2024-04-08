import { contentfulClient, getContentfulImageUrl } from "@/utils/contentful";
import {
  MILESTONES_CONTENT_TYPE_ID,
  MilestonesFields,
  MilestonesSkeleton,
} from "../types";
import { useQuery } from "@tanstack/react-query";
import { StickyScroll } from "./StickyScroll";
import { StickyScrollSkeleton } from "./MilestonesSkeleton";

const fetchMilestones = async () => {
  return contentfulClient.getEntries<MilestonesSkeleton>({
    content_type: MILESTONES_CONTENT_TYPE_ID,
    // @ts-ignore
    order: "fields.date",
  });
};

export const Milestones = () => {
  const { isLoading, data, error } = useQuery({
    queryKey: ["milestones"],
    queryFn: fetchMilestones,
  });
  return (
    <div>
      {isLoading && <StickyScrollSkeleton />}
      {error && <div>Error</div>}
      {data && (
        <StickyScroll
          content={[
            ...data.items.map((item) => ({
              ...item.fields,
              content: (
                <img
                  src={getContentfulImageUrl(
                    (item.fields as MilestonesFields).picture.fields.file
                      ?.url as string,
                    "webp",
                    400,
                    400
                  )}
                  className="w-full h-full object-cover"
                />
              ),
            })),
            {
              title: "To Be Continued ...",
              description:
                "We are always adding more milestones to our journey",
              date: "to infinity and beyond",
            },
          ]}
        />
      )}
    </div>
  );
};
