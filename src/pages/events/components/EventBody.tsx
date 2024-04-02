import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { BLOCKS } from "@contentful/rich-text-types";
import { EventFields } from "../types";
export const EventBody = ({ event }: { event: EventFields }) => {
  console.log(event);
  return (
    <article className="prose prose-invert max-w-full">
      {documentToReactComponents(event.body, {
        renderNode: {
          [BLOCKS.EMBEDDED_ASSET]: (node) => (
            <figure>
              <div className="h-[24rem] w-full overflow-hidden flex items-center justify-center">
                <img
                  className="h-full  rounded-xl"
                  src={node.data.target.fields.file.url}
                  alt="Image Description"
                />
              </div>
              <figcaption className="mt-3 text-sm text-center text-gray-500">
                {node.data.target.fields.description}
              </figcaption>
            </figure>
          ),
        },
      })}
    </article>
  );
};
