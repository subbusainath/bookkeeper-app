import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import type {
  Resume, ResumeData, ResumeSettings,
  ExperienceEntry, EducationEntry, SkillGroup,
  ProjectEntry, CertificationEntry,
} from '@resume-builder/shared';
import { generateId } from '@/lib/utils';

interface ResumeStore {
  resume: Resume | null;
  isDirty: boolean;
  isSaving: boolean;
  setResume: (resume: Resume) => void;
  updateTitle: (title: string) => void;
  updateSettings: (settings: Partial<ResumeSettings>) => void;
  updatePersonal: (personal: Partial<ResumeData['personal']>) => void;
  addExperience: () => void;
  updateExperience: (id: string, data: Partial<ExperienceEntry>) => void;
  removeExperience: (id: string) => void;
  addEducation: () => void;
  updateEducation: (id: string, data: Partial<EducationEntry>) => void;
  removeEducation: (id: string) => void;
  addSkillGroup: () => void;
  updateSkillGroup: (id: string, data: Partial<SkillGroup>) => void;
  removeSkillGroup: (id: string) => void;
  addProject: () => void;
  updateProject: (id: string, data: Partial<ProjectEntry>) => void;
  removeProject: (id: string) => void;
  addCertification: () => void;
  updateCertification: (id: string, data: Partial<CertificationEntry>) => void;
  removeCertification: (id: string) => void;
  updateSectionOrder: (order: ResumeData['sectionOrder']) => void;
  markSaved: () => void;
  setSaving: (saving: boolean) => void;
}

/** Marks the resume as dirty — used inside every mutation. */
const dirty = { isDirty: true } as const;

export const useResumeStore = create<ResumeStore>()(
  subscribeWithSelector((set) => ({
    resume: null,
    isDirty: false,
    isSaving: false,

    setResume: (resume) => set({ resume, isDirty: false }),

    updateTitle: (title) =>
      set((s) => ({ resume: s.resume ? { ...s.resume, title } : null, ...dirty })),

    updateSettings: (settings) =>
      set((s) => ({
        resume: s.resume ? { ...s.resume, settings: { ...s.resume.settings, ...settings } } : null,
        ...dirty,
      })),

    updatePersonal: (personal) =>
      set((s) => ({
        resume: s.resume
          ? { ...s.resume, data: { ...s.resume.data, personal: { ...s.resume.data.personal, ...personal } } }
          : null,
        ...dirty,
      })),

    addExperience: () =>
      set((s) => {
        if (!s.resume) return {};
        const entry: ExperienceEntry = {
          id: generateId(), company: '', position: '', location: '',
          startDate: '', endDate: '', isCurrent: false, bullets: [''],
        };
        return { resume: { ...s.resume, data: { ...s.resume.data, experience: [...s.resume.data.experience, entry] } }, ...dirty };
      }),

    updateExperience: (id, data) =>
      set((s) => ({
        resume: s.resume
          ? { ...s.resume, data: { ...s.resume.data, experience: s.resume.data.experience.map((e) => e.id === id ? { ...e, ...data } : e) } }
          : null,
        ...dirty,
      })),

    removeExperience: (id) =>
      set((s) => ({
        resume: s.resume
          ? { ...s.resume, data: { ...s.resume.data, experience: s.resume.data.experience.filter((e) => e.id !== id) } }
          : null,
        ...dirty,
      })),

    addEducation: () =>
      set((s) => {
        if (!s.resume) return {};
        const entry: EducationEntry = {
          id: generateId(), institution: '', degree: '', field: '',
          location: '', startDate: '', endDate: '',
        };
        return { resume: { ...s.resume, data: { ...s.resume.data, education: [...s.resume.data.education, entry] } }, ...dirty };
      }),

    updateEducation: (id, data) =>
      set((s) => ({
        resume: s.resume
          ? { ...s.resume, data: { ...s.resume.data, education: s.resume.data.education.map((e) => e.id === id ? { ...e, ...data } : e) } }
          : null,
        ...dirty,
      })),

    removeEducation: (id) =>
      set((s) => ({
        resume: s.resume
          ? { ...s.resume, data: { ...s.resume.data, education: s.resume.data.education.filter((e) => e.id !== id) } }
          : null,
        ...dirty,
      })),

    addSkillGroup: () =>
      set((s) => {
        if (!s.resume) return {};
        const group: SkillGroup = { id: generateId(), category: '', items: [] };
        return { resume: { ...s.resume, data: { ...s.resume.data, skills: [...s.resume.data.skills, group] } }, ...dirty };
      }),

    updateSkillGroup: (id, data) =>
      set((s) => ({
        resume: s.resume
          ? { ...s.resume, data: { ...s.resume.data, skills: s.resume.data.skills.map((g) => g.id === id ? { ...g, ...data } : g) } }
          : null,
        ...dirty,
      })),

    removeSkillGroup: (id) =>
      set((s) => ({
        resume: s.resume
          ? { ...s.resume, data: { ...s.resume.data, skills: s.resume.data.skills.filter((g) => g.id !== id) } }
          : null,
        ...dirty,
      })),

    addProject: () =>
      set((s) => {
        if (!s.resume) return {};
        const project: ProjectEntry = {
          id: generateId(), name: '', description: '', url: '', technologies: [], bullets: [''],
        };
        return { resume: { ...s.resume, data: { ...s.resume.data, projects: [...s.resume.data.projects, project] } }, ...dirty };
      }),

    updateProject: (id, data) =>
      set((s) => ({
        resume: s.resume
          ? { ...s.resume, data: { ...s.resume.data, projects: s.resume.data.projects.map((p) => p.id === id ? { ...p, ...data } : p) } }
          : null,
        ...dirty,
      })),

    removeProject: (id) =>
      set((s) => ({
        resume: s.resume
          ? { ...s.resume, data: { ...s.resume.data, projects: s.resume.data.projects.filter((p) => p.id !== id) } }
          : null,
        ...dirty,
      })),

    addCertification: () =>
      set((s) => {
        if (!s.resume) return {};
        const cert: CertificationEntry = { id: generateId(), name: '', issuer: '', date: '', url: '' };
        return { resume: { ...s.resume, data: { ...s.resume.data, certifications: [...s.resume.data.certifications, cert] } }, ...dirty };
      }),

    updateCertification: (id, data) =>
      set((s) => ({
        resume: s.resume
          ? { ...s.resume, data: { ...s.resume.data, certifications: s.resume.data.certifications.map((c) => c.id === id ? { ...c, ...data } : c) } }
          : null,
        ...dirty,
      })),

    removeCertification: (id) =>
      set((s) => ({
        resume: s.resume
          ? { ...s.resume, data: { ...s.resume.data, certifications: s.resume.data.certifications.filter((c) => c.id !== id) } }
          : null,
        ...dirty,
      })),

    updateSectionOrder: (sectionOrder) =>
      set((s) => ({
        resume: s.resume ? { ...s.resume, data: { ...s.resume.data, sectionOrder } } : null,
        ...dirty,
      })),

    markSaved: () => set({ isDirty: false, isSaving: false }),
    setSaving: (isSaving) => set({ isSaving }),
  })),
);
