import type { Resume } from '@resume-builder/shared';
import { ModernMinimalTemplate } from './templates/modern-minimal';

interface ResumePreviewProps {
  resume: Resume;
}

/**
 * Renders the correct template component for the given resume.
 * Add new template components here as templateIds are introduced.
 */
export function ResumePreview({ resume }: ResumePreviewProps) {
  return (
    <div className="flex h-full w-full items-start justify-center overflow-auto p-6">
      <div style={{ transform: 'scale(0.75)', transformOrigin: 'top center' }} className="origin-top shadow-2xl shadow-brand-900/10">
        <ResumeTemplate resume={resume} />
      </div>
    </div>
  );
}

function ResumeTemplate({ resume }: { resume: Resume }) {
  // Default to ModernMinimal for any unrecognised templateId
  return <ModernMinimalTemplate resume={resume} />;
}
