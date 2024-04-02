import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { EventFields } from "../types";
import { getContentfulImageUrl } from "@/utils/contentful";
export const EventBody = ({ event }: { event: EventFields }) => {
  console.log(event);
  return (
    <>
      <article className="prose prose-invert max-w-full ">
        {documentToReactComponents(event.body)}
      </article>
    </>
  );
};
