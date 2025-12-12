import { PropsWithChildren } from 'react';
import Header from '../header';
import Footer from '../footer';
import { ShootingStars } from '../ui/shooting-stars';

import './Stars.css';

export default function PageLayout(props: PropsWithChildren) {
  return (
    <div className="flex relative flex-col w-full min-h-screen justify-between bg-white dark:bg-gradient-to-br dark:from-[#0a1628] dark:via-[#16213e] dark:to-[#002614]">
      <div className="relative z-10">
        <Header />
      </div>
      <main
        id="content"
        role="main"
        className={'w-full text-gray-900 dark:text-gray-100 relative z-10'}
      >
        {props.children}
      </main>
      <div className="relative z-10">
        <Footer />
      </div>

      {/* Old CSS Stars */}
      <div
        className={'h-full absolute top-0 w-full opacity-30 dark:opacity-100 overflow-hidden z-0'}
      >
        <div id="stars" className="will-change-transform"></div>
        <div id="stars2" className="will-change-transform"></div>
        <div id="stars3" className="will-change-transform"></div>
      </div>

      {/* Shooting Stars */}
      <div className="fixed inset-0 pointer-events-none z-0 hidden dark:block">
        <ShootingStars
          starColor="#00FFAA" // green
          trailColor="#7B00FF" // purple
        />
      </div>
    </div>
  );
}
