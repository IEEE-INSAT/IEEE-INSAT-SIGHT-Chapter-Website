import { ReactNode } from 'react';
import { Link, LinkProps } from 'react-router-dom';
import { Logo } from './header';
import { SITE } from '@/config/site';

const FooterLink = (props: LinkProps) => {
  return (
    <Link
      className="link-underline inline-flex gap-x-2 text-gray-600 hover:text-sight-600 transition-colors dark:text-gray-400 dark:hover:text-sight-400"
      {...props}
    />
  );
};

const ExternalLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    className="link-underline inline-flex gap-x-2 text-gray-600 hover:text-sight-600 transition-colors dark:text-gray-400 dark:hover:text-sight-400"
    href={href}
    target="_blank"
    rel="noopener noreferrer"
  >
    {children}
  </a>
);

const socialClassName =
  'size-10 inline-flex justify-center items-center rounded-full border border-black/10 text-gray-700 hover:-translate-y-1 hover:border-sight-600 hover:bg-sight-600 hover:text-white transition-all duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-sight-400 dark:border-white/15 dark:text-gray-300 dark:hover:border-sight-500 dark:hover:text-white';

const Footer = () => {
  return (
    <footer className="relative z-10 w-full mt-16 border-t border-black/5 bg-white/60 backdrop-blur dark:border-white/10 dark:bg-ink-900/60">
      {/* Brand stripe */}
      <div className="h-1 w-full bg-gradient-to-r from-ieee-600 via-sight-500 to-sight-600" />
      <div className="w-full max-w-[85rem] py-12 px-4 sm:px-6 lg:px-8 lg:pt-16 mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-full lg:col-span-2 space-y-4">
            <Link to="/" aria-label="Home" className="inline-block">
              <Logo />
            </Link>
            <p className="max-w-sm text-sm text-gray-600 dark:text-gray-400">
              Students using technology to tackle real problems in their communities: health,
              energy, education and the environment. A Special Interest Group of the IEEE INSAT
              Student Branch.
            </p>
          </div>

          <div className="col-span-1">
            <h4 className="font-display font-semibold text-gray-900 dark:text-gray-100">About</h4>
            <div className="mt-3 grid space-y-3 text-sm">
              <p>
                <FooterLink to="/who-are-we">Who We Are</FooterLink>
              </p>
              <p>
                <FooterLink to="/team">Our Team</FooterLink>
              </p>
              <p>
                <FooterLink to="/join-us">Join SIGHT</FooterLink>
              </p>
            </div>
          </div>

          <div className="col-span-1">
            <h4 className="font-display font-semibold text-gray-900 dark:text-gray-100">
              Our Work
            </h4>
            <div className="mt-3 grid space-y-3 text-sm">
              <p>
                <FooterLink to="/activities">Activities</FooterLink>
              </p>
              <p>
                <FooterLink to="/events">Events</FooterLink>
              </p>
              <p>
                <FooterLink to="/docs">Documentation</FooterLink>
              </p>
            </div>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h4 className="font-display font-semibold text-gray-900 dark:text-gray-100">IEEE</h4>
            <div className="mt-3 grid space-y-3 text-sm">
              <p>
                <ExternalLink href={SITE.links.sightGlobal}>IEEE SIGHT Global</ExternalLink>
              </p>
              <p>
                <ExternalLink href={SITE.links.studentBranch}>
                  IEEE INSAT Student Branch
                </ExternalLink>
              </p>
              <p>
                <ExternalLink href="https://ieee.tn/">IEEE Tunisia Section</ExternalLink>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-black/5 dark:border-white/10 grid gap-y-4 sm:flex sm:justify-between sm:items-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © {new Date().getFullYear()} {SITE.shortName} · All rights reserved ·{' '}
            <a
              href="https://www.linkedin.com/in/mahdi-chaari-5195421b9/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold hover:text-sight-600 dark:hover:text-sight-400"
            >
              Developed with 💖
            </a>
          </p>
          <div className="flex gap-2">
            <a
              className={socialClassName}
              href={SITE.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit our Facebook page"
            >
              <svg
                className="flex-shrink-0 size-4"
                xmlns="http://www.w3.org/2000/svg"
                width={16}
                height={16}
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z" />
              </svg>
            </a>
            <a
              className={socialClassName}
              href={SITE.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit our Instagram page"
            >
              <InstagramIcon />
            </a>
            <a
              className={socialClassName}
              href={`mailto:${SITE.email}`}
              aria-label="Send us an email"
            >
              <svg
                className="flex-shrink-0 size-4"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;

const InstagramIcon = () => (
  <svg
    className="flex-shrink-0 size-4"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);
