import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { EventFields, EventSkeleton } from "../types";
export const EventBody = ({ event }: { event: EventFields }) => {
  return (
    <article className="prose prose-invert max-w-full mx-auto">
      {documentToReactComponents(event.body)}
    </article>
  );
};
