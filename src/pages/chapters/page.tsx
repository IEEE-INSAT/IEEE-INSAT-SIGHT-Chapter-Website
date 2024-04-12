import { ContentPageLayout } from "@/components/layout/contentPageLayout";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";
import { contentfulClient } from "@/utils/contentful";
import {
  TEAM_CONTENT_TYPE_ID,
  TeamFields,
  TeamSkeleton,
} from "../landing/types";
import { useQuery } from "@tanstack/react-query";
import { ChapterFields } from "./types";
import { Chapter } from "./components/Chapter";
const fetchTeams = async () => {
  const data = await contentfulClient.getEntries<TeamSkeleton>({
    content_type: TEAM_CONTENT_TYPE_ID,
    include: 1,
    // @ts-ignore
    order: "fields.order",
  });

  const chapters =
    (
      data?.includes?.Entry &&
      data.includes.Entry.map(
        (chapter) =>
          ({
            id: chapter.sys.id,
            ...chapter.fields,
          } as ChapterFields & { id: string })
      )
    )?.sort((a, b) => {
      if (a.isSb) return -1;
      return a.year.localeCompare(b.year);
    }) || [];
  const teamMap = data.items.reduce((prev, member) => {
    // @ts-ignore
    if (prev.has(member.fields.chapter.sys.id)) {
      // @ts-ignore
      prev.get(member.fields.chapter.sys.id)?.push(member.fields);
    } else {
      // @ts-ignore
      prev.set(member.fields.chapter.sys.id, [member.fields]);
    }
    return prev;
  }, new Map<string, TeamFields[]>());
  console.log(data.items[0].fields.chapter);
  return { chapters, map: teamMap };
};

const ChaptersPage = () => {
  const { data } = useQuery({
    queryKey: ["teams", "all"],
    queryFn: fetchTeams,
  });
  console.log(data?.map.entries());
  return (
    <ContentPageLayout
      title="Our Subunits"
      description="Various Subunits Accomodating for the technical needs of every member"
    >
      <div className="relative max-w-5xl px-4 sm:px-6 lg:px-8 mx-auto space-y-9">
        {data &&
          data?.chapters.map((chapter) => (
            <Chapter chpater={chapter} team={data.map.get(chapter.id) || []} />
          ))}
      </div>
    </ContentPageLayout>
  );
};

export { ChaptersPage as Component };

export function ErrorBoundary() {
  let error = useRouteError();
  return isRouteErrorResponse(error) ? (
    <h1>
      {error.status} {error.statusText}
    </h1>
  ) : (
    <h1>{JSON.stringify(error)}</h1>
  );
}
