import { PropsWithChildren } from 'react';
import Header from '../header';
import Footer from '../footer';
import { BackToTop, ScrollProgress } from '../motion';

/** Soft brand-coloured glows over a faint grid, replacing the old starfield. */
const Backdrop = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
    <div className="absolute inset-x-0 top-0 h-[70rem] bg-brand-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
    {/* Radial gradients instead of blur filters: same look, far cheaper to paint */}
    <div className="absolute -top-64 -left-64 size-[56rem] bg-[radial-gradient(closest-side,rgb(79_182_255/0.28),transparent)] dark:bg-[radial-gradient(closest-side,rgb(0_98_155/0.35),transparent)]" />
    <div className="absolute -top-48 -right-64 size-[52rem] bg-[radial-gradient(closest-side,rgb(253_176_113/0.35),transparent)] dark:bg-[radial-gradient(closest-side,rgb(194_81_0/0.22),transparent)]" />
    <div className="absolute -bottom-40 left-1/2 h-[40rem] w-[80rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(255_209_168/0.3),transparent)] dark:bg-[radial-gradient(closest-side,rgb(10_57_87/0.5),transparent)]" />
  </div>
);

export default function PageLayout(props: PropsWithChildren) {
  return (
    <div className="flex relative flex-col w-full min-h-screen justify-between bg-sand dark:bg-ink">
      <ScrollProgress />
      <Backdrop />
      <Header />
      <main
        id="content"
        role="main"
        className={'w-full text-gray-900 dark:text-gray-100 relative z-10'}
      >
        {props.children}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
