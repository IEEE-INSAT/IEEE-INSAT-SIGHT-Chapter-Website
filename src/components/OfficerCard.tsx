import { Mail } from 'lucide-react';
import { Slide, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Officer } from '@/data/types';
import { SpotlightCard } from '@/components/motion';
import { LinkedInIcon } from '@/components/Icons';

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase())
    .join('');

const copyEmail = (email: string) => {
  navigator.clipboard.writeText(email);
  toast('Email copied to clipboard', {
    position: 'bottom-center',
    autoClose: 1400,
    hideProgressBar: true,
    closeButton: false,
    transition: Slide,
    theme: 'dark',
    style: { backgroundColor: '#0D2133', borderRadius: '999px', minHeight: 0 },
  });
};

const iconButton =
  'inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-black/10 text-gray-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-sight-600 hover:bg-sight-600 hover:text-white active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-sight-400 dark:border-white/15 dark:text-gray-300 dark:hover:border-sight-500 dark:hover:bg-sight-600';

export const OfficerCard = ({ officer, photo }: { officer: Officer; photo?: string }) => {
  const src = officer.photo ?? photo;
  return (
    <SpotlightCard className="card group flex h-full flex-col items-center p-8 text-center lg:p-10 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sight-600/10">
      <div className="relative">
        {/* Gradient ring that spins up on hover */}
        <div
          aria-hidden="true"
          className="absolute -inset-1.5 rounded-full bg-[conic-gradient(from_0deg,#00629B,#C25100,#F98538,#00629B)] opacity-30 transition-opacity duration-500 group-hover:animate-spin-slow group-hover:opacity-100"
        />
        <div className="relative size-32 overflow-hidden rounded-full border-4 border-white bg-white dark:border-ink-800">
          {src ? (
            <img
              src={src}
              alt={officer.name}
              loading="lazy"
              className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="flex size-full items-center justify-center bg-gradient-to-br from-ieee-600 to-sight-600 font-display text-4xl font-extrabold text-white">
              {initials(officer.name)}
            </div>
          )}
        </div>
      </div>
      <h3 className="mt-6 text-xl font-bold text-gray-900 dark:text-white">{officer.name}</h3>
      <p className="mt-1 font-medium text-sight-700 dark:text-sight-400">{officer.role}</p>
      <div className="mt-auto flex gap-2 pt-5">
        {officer.linkedin && (
          <a
            href={officer.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${officer.name} on LinkedIn`}
            className={iconButton}
          >
            <LinkedInIcon color="currentColor" />
          </a>
        )}
        {officer.email && (
          <button
            type="button"
            onClick={() => copyEmail(officer.email as string)}
            aria-label={`Copy ${officer.name}'s email address`}
            title={officer.email}
            className={iconButton}
          >
            <Mail className="size-4" />
          </button>
        )}
      </div>
    </SpotlightCard>
  );
};
