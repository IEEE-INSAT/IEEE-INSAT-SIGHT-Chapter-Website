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
              <div className="h-[12rem] md:h-[24rem]  w-full overflow-hidden flex items-center justify-center">
                <img
                  className="object-contain w-fit h-fit max-w-full max-h-full rounded-xl"
                  src={node.data.target.fields.file.url}
                  alt="Image Description"
                  width={node.data.target.fields.file.details.image.width}
                  height={node.data.target.fields.file.details.image.height}
                />
              </div>
              <figcaption className="mt-3 text-sm text-center text-gray-500">
                {node.data.target.fields.title}
              </figcaption>
            </figure>
          ),
        },
      })}
    </article>
  );
};
