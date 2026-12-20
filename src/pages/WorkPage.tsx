import { useCallback, useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FLAGSHIP_PROJECTS } from '../data/profile';
import type { FlagshipProject, OpenVsxState } from '../types';
import { CaseStudyDrawer } from '../components/CaseStudyDrawer';
import { OpenVsxPulse } from '../components/OpenVsxPulse';
import { PageHeader } from '../components/PageHeader';
import { PageTransition } from '../components/PageTransition';
import { ProjectsSection } from '../components/ProjectsSection';
import { ToolsShelf } from '../components/ToolsShelf';

interface WorkPageProps {
  openVsx: OpenVsxState;
  onToast: (message: string) => void;
}

export function WorkPage({ openVsx, onToast }: WorkPageProps) {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const selectedProject = useMemo<FlagshipProject | null>(() => {
    if (!projectId) return null;
    return FLAGSHIP_PROJECTS.find((p) => p.id === projectId) ?? null;
  }, [projectId]);

  const handleSelectProject = useCallback(
    (project: FlagshipProject) => {
      navigate(`/work/${project.id}`);
    },
    [navigate]
  );

  const handleClose = useCallback(() => {
    navigate('/work', { replace: true });
  }, [navigate]);

  const handleNavigate = useCallback(
    (direction: 'prev' | 'next') => {
      if (!selectedProject) return;
      const idx = FLAGSHIP_PROJECTS.findIndex((p) => p.id === selectedProject.id);
      if (idx === -1) return;
      const nextIdx =
        direction === 'next'
          ? (idx + 1) % FLAGSHIP_PROJECTS.length
          : (idx - 1 + FLAGSHIP_PROJECTS.length) % FLAGSHIP_PROJECTS.length;
      navigate(`/work/${FLAGSHIP_PROJECTS[nextIdx].id}`, { replace: true });
    },
    [selectedProject, navigate]
  );

  return (
    <PageTransition>
      <PageHeader
        section="Work"
        code="02"
        title="Shipped systems &"
        accentText="live tools."
        description="Eight evaluated AI, systems, RL, and security architectures with interactive component diagrams — plus four deployed web apps you can try live."
      />
      <OpenVsxPulse openVsx={openVsx} />
      <ProjectsSection
        openVsx={openVsx}
        onSelectProject={handleSelectProject}
        hideHeading
      />
      <ToolsShelf />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-16 pt-2 flex justify-end">
        <Link
          to="/research"
          className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-theme-inner border border-line-strong bg-tint-xs hover:bg-tint-md text-[13px] font-medium text-fg transition-colors"
        >
          <span>Next: IEEE Research</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      <CaseStudyDrawer
        project={selectedProject}
        openVsx={openVsx}
        onClose={handleClose}
        onNavigate={handleNavigate}
        onToast={onToast}
      />
    </PageTransition>
  );
}
