import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BuildLog } from '../components/BuildLog';
import { ExperienceSection } from '../components/ExperienceSection';
import { PageHeader } from '../components/PageHeader';
import { PageTransition } from '../components/PageTransition';

interface ExperiencePageProps {
  onToast: (message: string) => void;
}

export function ExperiencePage({ onToast }: ExperiencePageProps) {
  return (
    <PageTransition>
      <PageHeader
        section="Experience"
        code="01"
        title="Where I’ve built"
        accentText="& studied."
        description="Forward Deployed Engineering at Sagepilot AI, technical leadership at NEURØN AI Club, B.Tech CS & AI at Amrita Vishwa Vidyapeetham (CGPA 8.41), and 5 proctored DataCamp Associate certifications."
      />
      <ExperienceSection onToast={onToast} hideHeading />
      <BuildLog />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-16 pt-2 flex justify-end">
        <Link
          to="/work"
          className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-theme-inner border border-line-strong bg-tint-xs hover:bg-tint-md text-[13px] font-medium text-fg transition-colors"
        >
          <span>Next: Explore Selected Work</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </PageTransition>
  );
}
