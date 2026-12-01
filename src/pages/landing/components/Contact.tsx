import { SITE } from '@/config/site';
import { Reveal } from '@/components/motion';

export default function Contact() {
  return (
    <>
      {/* Contact Us */}
      <div className="max-w-[85rem] px-4 py-20 sm:px-6 lg:px-8 lg:py-28 mx-auto">
        <Reveal className="max-w-3xl mx-auto">
          <div className="text-center">
            <span className="eyebrow">Get in touch</span>
            <h2 className="mt-5 text-4xl font-extrabold text-gray-900 md:text-5xl lg:text-6xl dark:text-white">
              Have a problem worth solving?
            </h2>
            <p className="mt-5 text-lg text-gray-600 md:text-xl dark:text-gray-400">
              Community organisations, partners and students: tell us about it and we'll get in
              touch.
            </p>
          </div>
        </Reveal>
        <Reveal className="mt-14 max-w-2xl mx-auto">
          {/* Card */}
          <div className="card flex flex-col p-6 sm:p-10 lg:p-12">
            <h2 className="mb-8 text-xl font-semibold text-gray-800 dark:text-gray-200">
              Fill in the form
            </h2>
            <form action={`mailto:${SITE.email}`} method="get" encType="text/plain">
              <div className="grid gap-4 lg:gap-6">
                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                  <div className={'col-span-2'}>
                    <label
                      htmlFor="hs-lastname-contacts-1"
                      className="block mb-2 text-sm text-gray-700 font-medium dark:text-white"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="subject"
                      id="hs-lastname-contacts-1"
                      className="py-3 px-4 block w-full border-gray-200 rounded-xl text-sm bg-white focus:border-sight-500 focus:ring-sight-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-ink dark:border-white/10 dark:text-gray-200 dark:focus:border-sight-400 dark:focus:ring-sight-400"
                    />
                  </div>
                </div>
                {/* End Grid */}
                {/* Grid */}
                <div className="grid grid-cols-1">
                  <div>
                    <label
                      htmlFor="hs-email-contacts-1"
                      className="block mb-2 text-sm text-gray-700 font-medium dark:text-white"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="hs-email-contacts-1"
                      autoComplete="email"
                      className="py-3 px-4 block w-full border-gray-200 rounded-xl text-sm bg-white focus:border-sight-500 focus:ring-sight-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-ink dark:border-white/10 dark:text-gray-200 dark:focus:border-sight-400 dark:focus:ring-sight-400"
                    />
                  </div>
                </div>
                {/* End Grid */}
                <div>
                  <label
                    htmlFor="hs-about-contacts-1"
                    className="block mb-2 text-sm text-gray-700 font-medium dark:text-white"
                  >
                    Details
                  </label>
                  <textarea
                    id="hs-about-contacts-1"
                    name="body"
                    rows={4}
                    className="py-3 px-4 block w-full border-gray-200 rounded-xl text-sm bg-white focus:border-sight-500 focus:ring-sight-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-ink dark:border-white/10 dark:text-gray-200 dark:focus:border-sight-400 dark:focus:ring-sight-400"
                    defaultValue={''}
                  />
                </div>
              </div>
              {/* End Grid */}
              <div className="mt-6 grid">
                <button type="submit" value={'Send'} className="btn-primary w-full !py-3">
                  Send inquiry
                </button>
              </div>
              <div className="mt-3 text-center">
                <p className="text-sm text-gray-500">We'll get back to you in 1-2 business days.</p>
              </div>
            </form>
          </div>
          {/* End Card */}
        </Reveal>
      </div>
      {/* End Contact Us */}
    </>
  );
}
