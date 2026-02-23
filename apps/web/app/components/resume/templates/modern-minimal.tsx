import type {
  Resume, ExperienceEntry, EducationEntry,
  SkillGroup, ProjectEntry, CertificationEntry,
} from '@resume-builder/shared';
import { formatDate } from '@/lib/utils';

const COLOR_MAP: Record<string, { primary: string; accent: string }> = {
  teal: { primary: '#134e4a', accent: '#14b8a6' },
  navy: { primary: '#1e3a8a', accent: '#1e40af' },
  slate: { primary: '#1e293b', accent: '#475569' },
  emerald: { primary: '#064e3b', accent: '#10b981' },
  violet: { primary: '#4c1d95', accent: '#7c3aed' },
  rose: { primary: '#881337', accent: '#e11d48' },
};

interface Colors { primary: string; accent: string }

export function ModernMinimalTemplate({ resume }: { resume: Resume }) {
  const { data, settings } = resume;
  const colors = COLOR_MAP[settings.colorScheme] ?? COLOR_MAP.teal;
  const fontSize = settings.fontSize === 'sm' ? '11px' : settings.fontSize === 'lg' ? '13px' : '12px';

  return (
    <div style={{
      width: settings.pageSize === 'A4' ? '210mm' : '215.9mm',
      minHeight: settings.pageSize === 'A4' ? '297mm' : '279.4mm',
      fontFamily: settings.fontFamily ?? 'Plus Jakarta Sans',
      fontSize,
      backgroundColor: '#ffffff',
      color: '#1a1a1a',
      padding: '12mm 14mm',
      boxSizing: 'border-box',
    }}>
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
          {[data.personal.email, data.personal.phone, data.personal.location, data.personal.website, data.personal.linkedin, data.personal.github]
            .filter(Boolean)
            .map((v, i) => <span key={i}>{v}</span>)}
        </div>
      </header>

      {data.personal.summary && (
        <Section colors={colors} title="Summary">
          <p style={{ lineHeight: 1.6, color: '#333', fontSize: '0.95em' }}>{data.personal.summary}</p>
        </Section>
      )}

      {data.experience.length > 0 && (
        <Section colors={colors} title="Experience">
          {data.experience.map((e) => <ExpItem key={e.id} entry={e} colors={colors} />)}
        </Section>
      )}

      {data.education.length > 0 && (
        <Section colors={colors} title="Education">
          {data.education.map((e) => <EduItem key={e.id} entry={e} colors={colors} />)}
        </Section>
      )}

      {data.skills.length > 0 && (
        <Section colors={colors} title="Skills">
          {data.skills.map((g) => <SkillItem key={g.id} group={g} colors={colors} />)}
        </Section>
      )}

      {data.projects.length > 0 && (
        <Section colors={colors} title="Projects">
          {data.projects.map((p) => <ProjectItem key={p.id} entry={p} colors={colors} />)}
        </Section>
      )}

      {data.certifications.length > 0 && (
        <Section colors={colors} title="Certifications">
          {data.certifications.map((c) => <CertItem key={c.id} entry={c} colors={colors} />)}
        </Section>
      )}
    </div>
  );
}

function Section({ title, colors, children }: { title: string; colors: Colors; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: '7mm' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
        <h2 style={{ fontSize: '0.85em', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: colors.primary, whiteSpace: 'nowrap' }}>
          {title}
        </h2>
        <div style={{ flex: 1, height: '1px', backgroundColor: '#e2e8f0' }} />
      </div>
      {children}
    </section>
  );
}

function ExpItem({ entry, colors }: { entry: ExperienceEntry; colors: Colors }) {
  return (
    <div style={{ marginBottom: '5mm' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div>
          <span style={{ fontWeight: 600, color: colors.primary }}>{entry.position}</span>
          {entry.company && <span style={{ color: '#555' }}> · {entry.company}</span>}
          {entry.location && <span style={{ color: '#888', fontSize: '0.88em' }}> · {entry.location}</span>}
        </div>
        <span style={{ fontSize: '0.85em', color: '#777', whiteSpace: 'nowrap', marginLeft: '8px' }}>
          {formatDate(entry.startDate)} — {entry.isCurrent ? 'Present' : formatDate(entry.endDate)}
        </span>
      </div>
      {entry.bullets.filter(Boolean).length > 0 && (
        <ul style={{ marginTop: '4px', paddingLeft: '14px', lineHeight: 1.6, color: '#333' }}>
          {entry.bullets.filter(Boolean).map((b, i) => (
            <li key={i} style={{ marginBottom: '2px', fontSize: '0.93em' }}>{b}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function EduItem({ entry, colors }: { entry: EducationEntry; colors: Colors }) {
  return (
    <div style={{ marginBottom: '4mm', display: 'flex', justifyContent: 'space-between' }}>
      <div>
        <span style={{ fontWeight: 600, color: colors.primary }}>{entry.degree}{entry.field ? ` in ${entry.field}` : ''}</span>
        <div style={{ color: '#555', fontSize: '0.92em' }}>
          {[entry.institution, entry.location, entry.gpa && `GPA: ${entry.gpa}`, entry.honors].filter(Boolean).join(' · ')}
        </div>
      </div>
      <span style={{ fontSize: '0.85em', color: '#777', whiteSpace: 'nowrap', marginLeft: '8px' }}>
        {formatDate(entry.startDate)} — {formatDate(entry.endDate)}
      </span>
    </div>
  );
}

function SkillItem({ group, colors }: { group: SkillGroup; colors: Colors }) {
  if (!group.category && group.items.length === 0) return null;
  return (
    <div style={{ marginBottom: '3px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
      {group.category && <span style={{ fontWeight: 600, color: colors.primary, fontSize: '0.9em' }}>{group.category}:</span>}
      <span style={{ color: '#444', fontSize: '0.9em' }}>{group.items.join(', ')}</span>
    </div>
  );
}

function ProjectItem({ entry, colors }: { entry: ProjectEntry; colors: Colors }) {
  return (
    <div style={{ marginBottom: '4mm' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', flexWrap: 'wrap' }}>
        <span style={{ fontWeight: 600, color: colors.primary }}>{entry.name}</span>
        {entry.url && <span style={{ fontSize: '0.82em', color: '#888' }}>{entry.url}</span>}
        {entry.technologies.length > 0 && <span style={{ fontSize: '0.82em', color: '#777' }}>· {entry.technologies.join(', ')}</span>}
      </div>
      {entry.description && <p style={{ fontSize: '0.92em', color: '#444', marginTop: '2px' }}>{entry.description}</p>}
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

function CertItem({ entry, colors }: { entry: CertificationEntry; colors: Colors }) {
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
