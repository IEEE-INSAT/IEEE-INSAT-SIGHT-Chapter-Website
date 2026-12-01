import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { OFFICERS } from '@/data/officers';
import { OfficerCard } from '@/components/OfficerCard';
import { normaliseName, useOfficerPhotos } from '@/data/useOfficerPhotos';
import { Stagger, StaggerItem } from '@/components/motion';
import { Section, SectionHeading } from '@/components/ui/SectionHeading';

const Team = () => {
  const { data: photos } = useOfficerPhotos();

  return (
    <Section>
      <SectionHeading
        eyebrow="The people"
        title={
          <>
            Meet our <span className="text-gradient">officers</span>
          </>
        }
        description="The volunteers steering SIGHT INSAT this year. Reach out to any of them directly."
      />

      <Stagger className="grid grid-cols-1 gap-6 min-[460px]:grid-cols-2 lg:grid-cols-3">
        {OFFICERS.map(officer => (
          <StaggerItem key={officer.name}>
            <OfficerCard officer={officer} photo={photos?.get(normaliseName(officer.name))} />
          </StaggerItem>
        ))}
        <StaggerItem>
          <Link
            to="/team"
            className="group flex h-full min-h-72 flex-col items-center justify-center gap-5 rounded-2xl bg-gradient-to-br from-sight-600 to-sight-800 p-8 text-center text-white shadow-xl shadow-sight-600/20 transition-transform duration-300 hover:-translate-y-1.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-sight-300"
          >
            <span className="flex size-20 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/30 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12">
              <ArrowRight className="size-8" />
            </span>
            <span className="font-display text-2xl font-bold">Meet the whole team</span>
            <span className="text-white/80">Roles, socials and how to reach us</span>
          </Link>
        </StaggerItem>
      </Stagger>
    </Section>
  );
};
export default Team;
