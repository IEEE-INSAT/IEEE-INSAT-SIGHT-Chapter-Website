import { PropsWithChildren } from 'react';
import Header from '../header';
import Footer from '../footer';
import { StarsBackground } from '../ui/stars-background';

export default function PageLayout(props: PropsWithChildren) {
  return (
    <div className="flex relative flex-col w-full min-h-screen justify-between bg-white dark:bg-gradient-to-br dark:from-[#0a1628] dark:via-[#16213e] dark:to-[#002614]">
      <Header className="relative z-10" />
      <main
        id="content"
        role="main"
        className={'w-full text-gray-900 dark:text-gray-100 relative z-10'}
      >
        {props.children}
      </main>
      <Footer className="relative z-10" />
      <div className="fixed inset-0 pointer-events-none z-0">
        <StarsBackground starDensity={0.0002} className="opacity-50" />
      </div>
    </div>
  );
}
