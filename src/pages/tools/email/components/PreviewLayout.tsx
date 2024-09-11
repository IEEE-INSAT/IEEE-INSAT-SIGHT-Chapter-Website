import { PropsWithChildren } from "react";
import { GmailClone } from "./GmailView";

export const PreviewContainer = (
  props: PropsWithChildren<{
    data: string;
  }>
) => {
  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="dark:text-slate-100 text-4xl font-semibold text-center">
        Preview
      </div>
      <GmailClone>
        <iframe
          srcDoc={props.data}
          className="w-full bg-white h-[calc(100vh_-_140px)] lg:h-[calc(100vh_-_70px)] rounded-lg overflow-hidden max-h-full overflow-y-scroll"
        ></iframe>
      </GmailClone>
    </div>
  );
};
