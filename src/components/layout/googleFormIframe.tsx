import { AuroraBackground } from '@/components/AuroraBackground';
import { PropsWithChildren } from 'react';

export const GoogleFormIframe = (props: PropsWithChildren<{ formUrl: string }>) => {
  return (
    <div className="relative max-w-[75rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
      <AuroraBackground className="absolute top-0 left-0 w-full -z-10">
        <div />
      </AuroraBackground>
      {props.children}
      <div className="w-full flex justify-center card p-2">
        <iframe
          src={props.formUrl}
          className="w-full max-w-full h-[80vh] border-none rounded-xl"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};
