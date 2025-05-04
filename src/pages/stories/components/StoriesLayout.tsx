import { PropsWithChildren } from 'react';
import { OurStoriesHero } from './OurStoriesHero';

export const StoriesLayout = (props: PropsWithChildren) => (
  <div className="max-w-[85rem] py-10 px-6 lg:py-14 mx-auto">
    <OurStoriesHero />
    {props.children}
  </div>
);
