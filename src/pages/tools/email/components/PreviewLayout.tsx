import type { PropsWithChildren } from 'react';
import { GmailClone } from './GmailView';
import { Loader2 } from 'lucide-react';

export const PreviewContainer = (
  props: PropsWithChildren<{
    data: string;
    isLoading?: boolean;
    error?: string | null;
  }>,
) => {
  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="dark:text-slate-100 text-4xl font-semibold text-center">Preview</div>
      <GmailClone>
        {props.isLoading ? (
          <div className="w-full bg-white h-[calc(100vh_-_140px)] lg:h-[calc(100vh_-_70px)] flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
              <p className="text-gray-600">Rendering email template...</p>
            </div>
          </div>
        ) : props.error ? (
          <div className="w-full bg-white h-[calc(100vh_-_140px)] lg:h-[calc(100vh_-_70px)] flex items-center justify-center">
            <div className="text-center p-8 max-w-md">
              <div className="bg-red-100 text-red-800 p-4 rounded-lg mb-4">
                <p className="font-medium">Error rendering email template</p>
                <p className="text-sm mt-2">{props.error}</p>
              </div>
              <p className="text-gray-600 mt-4">
                Please check your inputs and try again. Make sure all required fields are filled
                correctly.
              </p>
            </div>
          </div>
        ) : (
          <iframe
            srcDoc={props.data}
            className="w-full bg-white h-[calc(100vh_-_140px)] lg:h-[calc(100vh_-_70px)] rounded-lg overflow-hidden max-h-full overflow-y-scroll"
            title="Email Preview"
            sandbox="allow-same-origin"
          ></iframe>
        )}
      </GmailClone>
    </div>
  );
};
