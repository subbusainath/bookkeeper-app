import type { Resume, ExperienceEntry, EducationEntry, SkillGroup, ProjectEntry, CertificationEntry } from '@resume-builder/shared';
import { formatDate } from '@/lib/utils';

const COLOR_MAP: Record<string, { primary: string; accent: string }> = {
  teal: { primary: '#134e4a', accent: '#14b8a6' },
  navy: { primary: '#1e3a8a', accent: '#1e40af' },
  slate: { primary: '#1e293b', accent: '#475569' },
  emerald: { primary: '#064e3b', accent: '#10b981' },
  violet: { primary: '#4c1d95', accent: '#7c3aed' },
  rose: { primary: '#881337', accent: '#e11d48' },
};

const SPACING_MAP = {
  compact: { section: 'mb-4', item: 'mb-2' },
  normal: { section: 'mb-6', item: 'mb-3' },
  relaxed: { section: 'mb-8', item: 'mb-4' },
};

interface TemplateProps {
  resume: Resume;
}

export function ModernMinimalTemplate({ resume }: TemplateProps) {
  const { data, settings } = resume;
  const colors = COLOR_MAP[settings.colorScheme] ?? COLOR_MAP.teal;
  const spacing = SPACING_MAP[settings.spacing];
  const fontSizeBase = settings.fontSize === 'sm' ? '11px' : settings.fontSize === 'lg' ? '13px' : '12px';

  return (
    <div
      style={{
        width: settings.pageSize === 'A4' ? '210mm' : '215.9mm',
        minHeight: settings.pageSize === 'A4' ? '297mm' : '279.4mm',
        fontFamily: settings.fontFamily ?? 'Plus Jakarta Sans',
        fontSize: fontSizeBase,
        backgroundColor: '#ffffff',
        color: '#1a1a1a',
        padding: '12mm 14mm',
        boxSizing: 'border-box',
      }}
    >
      {/* Header */}
      <header style={{ marginBottom: '8mm', borderBottom: `2px solid ${colors.accent}`, paddingBottom: '6mm' }}>
        <h1 style={{ fontSize: '2.2em', fontWeight: 700, color: colors.primary, marginBottom: '2px', letterSpacing: '-0.02em' }}>
          {data.personal.fullName || 'Your Name'}
        </h1>
        {data.personal.jobTitle && (
          <p style={{ fontSize: '1.05em', color: colors.accent, fontWeight: 500, marginBottom: '6px' }}>
            {data.personal.jobTitle}
          </p>
        )}
        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', fontSize: '0.88em', color: '#555' }}>
          {data.personal.email && <span>{data.personal.email}</span>}
          {data.personal.phone && <span>{data.personal.phone}</span>}
          {data.personal.location && <span>{data.personal.location}</span>}
          {data.personal.website && <span>{data.personal.website}</span>}
          {data.personal.linkedin && <span>{data.personal.linkedin}</span>}
          {data.personal.github && <span>{data.personal.github}</span>}
        </div>
      </header>

      {/* Summary */}
      {data.personal.summary && (
        <section style={{ marginBottom: '7mm' }}>
          <SectionTitle colors={colors} title="Summary" />
          <p style={{ lineHeight: 1.6, color: '#333', fontSize: '0.95em' }}>{data.personal.summary}</p>
        </section>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <section style={{ marginBottom: '7mm' }}>
          <SectionTitle colors={colors} title="Experience" />
          {data.experience.map((exp) => (
            <ExperienceItem key={exp.id} entry={exp} colors={colors} spacing={spacing} />
          ))}
        </section>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <section style={{ marginBottom: '7mm' }}>
          <SectionTitle colors={colors} title="Education" />
          {data.education.map((edu) => (
            <EducationItem key={edu.id} entry={edu} colors={colors} />
          ))}
        </section>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <section style={{ marginBottom: '7mm' }}>
          <SectionTitle colors={colors} title="Skills" />
          {data.skills.map((group) => (
            <SkillGroupItem key={group.id} group={group} colors={colors} />
          ))}
        </section>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <section style={{ marginBottom: '7mm' }}>
          <SectionTitle colors={colors} title="Projects" />
          {data.projects.map((project) => (
            <ProjectItem key={project.id} entry={project} colors={colors} />
          ))}
        </section>
      )}

      {/* Certifications */}
      {data.certifications.length > 0 && (
        <section style={{ marginBottom: '7mm' }}>
          <SectionTitle colors={colors} title="Certifications" />
          {data.certifications.map((cert) => (
            <CertificationItem key={cert.id} entry={cert} colors={colors} />
          ))}
        </section>
      )}
    </div>
  );
}

function SectionTitle({ title, colors }: { title: string; colors: { primary: string; accent: string } }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
      <h2 style={{ fontSize: '0.85em', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: colors.primary }}>
        {title}
      </h2>
      <div style={{ flex: 1, height: '1px', backgroundColor: '#e2e8f0' }} />
    </div>
  );
}

function ExperienceItem({ entry, colors, spacing }: { entry: ExperienceEntry; colors: { primary: string }; spacing: { item: string } }) {
  return (
    <div style={{ marginBottom: '5mm' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div>
          <span style={{ fontWeight: 600, color: colors.primary }}>{entry.position}</span>
          {entry.company && (
            <span style={{ color: '#555' }}> · {entry.company}</span>
          )}
          {entry.location && (
            <span style={{ color: '#888', fontSize: '0.88em' }}> · {entry.location}</span>
          )}
        </div>
        <span style={{ fontSize: '0.85em', color: '#777', whiteSpace: 'nowrap', marginLeft: '8px' }}>
          {formatDate(entry.startDate)} — {entry.isCurrent ? 'Present' : formatDate(entry.endDate)}
        </span>
      </div>
      {entry.bullets.filter(Boolean).length > 0 && (
        <ul style={{ marginTop: '4px', paddingLeft: '14px', lineHeight: 1.6, color: '#333' }}>
          {entry.bullets.filter(Boolean).map((bullet, i) => (
            <li key={i} style={{ marginBottom: '2px', fontSize: '0.93em' }}>{bullet}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function EducationItem({ entry, colors }: { entry: EducationEntry; colors: { primary: string } }) {
  return (
    <div style={{ marginBottom: '4mm', display: 'flex', justifyContent: 'space-between' }}>
      <div>
        <span style={{ fontWeight: 600, color: colors.primary }}>{entry.degree} {entry.field && `in ${entry.field}`}</span>
        <div style={{ color: '#555', fontSize: '0.92em' }}>
          {entry.institution}
          {entry.location && ` · ${entry.location}`}
          {entry.gpa && ` · GPA: ${entry.gpa}`}
          {entry.honors && ` · ${entry.honors}`}
        </div>
      </div>
      <span style={{ fontSize: '0.85em', color: '#777', whiteSpace: 'nowrap', marginLeft: '8px' }}>
        {formatDate(entry.startDate)} — {formatDate(entry.endDate)}
      </span>
    </div>
  );
}

function SkillGroupItem({ group, colors }: { group: SkillGroup; colors: { primary: string } }) {
  if (!group.category && group.items.length === 0) return null;
  return (
    <div style={{ marginBottom: '3px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
      {group.category && (
        <span style={{ fontWeight: 600, color: colors.primary, fontSize: '0.9em' }}>
          {group.category}:
        </span>
      )}
      <span style={{ color: '#444', fontSize: '0.9em' }}>{group.items.join(', ')}</span>
    </div>
  );
}

function ProjectItem({ entry, colors }: { entry: ProjectEntry; colors: { primary: string } }) {
  return (
    <div style={{ marginBottom: '4mm' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
        <span style={{ fontWeight: 600, color: colors.primary }}>{entry.name}</span>
        {entry.url && (
          <span style={{ fontSize: '0.82em', color: '#888' }}>{entry.url}</span>
        )}
        {entry.technologies.length > 0 && (
          <span style={{ fontSize: '0.82em', color: '#777' }}>· {entry.technologies.join(', ')}</span>
        )}
      </div>
      {entry.description && (
        <p style={{ fontSize: '0.92em', color: '#444', marginTop: '2px' }}>{entry.description}</p>
      )}
      {entry.bullets.filter(Boolean).length > 0 && (
        <ul style={{ marginTop: '3px', paddingLeft: '14px', lineHeight: 1.55, color: '#333' }}>
          {entry.bullets.filter(Boolean).map((b, i) => (
            <li key={i} style={{ fontSize: '0.9em', marginBottom: '2px' }}>{b}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function CertificationItem({ entry, colors }: { entry: CertificationEntry; colors: { primary: string } }) {
  return (
    <div style={{ marginBottom: '3mm', display: 'flex', justifyContent: 'space-between' }}>
      <div>
        <span style={{ fontWeight: 600, color: colors.primary }}>{entry.name}</span>
        <span style={{ color: '#555', fontSize: '0.9em' }}> · {entry.issuer}</span>
      </div>
      <span style={{ fontSize: '0.85em', color: '#777', whiteSpace: 'nowrap', marginLeft: '8px' }}>
        {formatDate(entry.date)}
      </span>
    </div>
  );
}
