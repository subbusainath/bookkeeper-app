import type { Resume } from '@resume-builder/shared';
import { ModernMinimalTemplate } from '@/components/resume/templates/modern-minimal';

interface ResumePreviewProps {
  resume: Resume;
}

/**
 * Renders the live resume preview by delegating to the correct template component.
 * Add new template components here as new templateIds are introduced.
 */
export function ResumePreview({ resume }: ResumePreviewProps) {
  return (
    <div className="flex h-full w-full items-start justify-center overflow-auto p-6">
      <div
        className="origin-top shadow-2xl shadow-brand-900/10"
        style={{ transform: 'scale(0.75)', transformOrigin: 'top center' }}
      >
        {/* Route to correct template */}
        <ResumeTemplate resume={resume} />
      </div>
    </div>
  );
}

function ResumeTemplate({ resume }: { resume: Resume }) {
  // All templates share the same data/settings shape — only the visual differs.
  // Default to modern-minimal for any unrecognised templateId.
  return <ModernMinimalTemplate resume={resume} />;
}
