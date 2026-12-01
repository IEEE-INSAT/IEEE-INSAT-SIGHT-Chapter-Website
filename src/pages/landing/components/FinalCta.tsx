import { SightLockup } from '@/components/brand/SightLockup';
import { ActionButton } from '@/components/ui/ActionButton';
import { Reveal } from '@/components/motion';
import { SITE } from '@/config/site';

/** Closing call to action with the lockup on a bold brand panel. */
export default function FinalCta() {
  return (
    <section className="mx-auto max-w-[85rem] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-white px-6 py-16 text-center shadow-2xl shadow-ieee-950/10 ring-1 ring-black/5 sm:px-12 lg:py-24 dark:bg-ink-800 dark:ring-white/10">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-brand-grid opacity-70" />
          <div
            aria-hidden="true"
            className="absolute -left-32 -top-32 -z-10 size-[30rem] bg-[radial-gradient(closest-side,rgb(27_143_214/0.25),transparent)]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-32 -right-32 -z-10 size-[30rem] bg-[radial-gradient(closest-side,rgb(238_106_18/0.25),transparent)]"
          />
          <SightLockup size="footer" />
          <h2 className="mx-auto mt-12 max-w-3xl text-4xl font-extrabold leading-tight text-gray-900 md:text-6xl dark:text-white">
            Ready to build something that <span className="text-gradient">matters</span>?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600 md:text-xl dark:text-gray-400">
            Join SIGHT INSAT, bring a problem worth solving, or follow along on our socials.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <ActionButton to="/join-us" size="lg">
              Join SIGHT
            </ActionButton>
            <ActionButton href={SITE.socials.instagram} variant="secondary" size="lg">
              Follow on Instagram
            </ActionButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
