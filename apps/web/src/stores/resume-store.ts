import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import type {
  Resume,
  ResumeData,
  ResumeSettings,
  ExperienceEntry,
  EducationEntry,
  SkillGroup,
  ProjectEntry,
  CertificationEntry,
} from '@resume-builder/shared';
import { DEFAULT_RESUME_DATA, DEFAULT_RESUME_SETTINGS } from '@/lib/constants';
import { generateId } from '@/lib/utils';

interface ResumeStore {
  resume: Resume | null;
  isDirty: boolean;
  isSaving: boolean;

  // Initialise from server data
  setResume: (resume: Resume) => void;

  // Top-level fields
  updateTitle: (title: string) => void;
  updateSettings: (settings: Partial<ResumeSettings>) => void;

  // Personal
  updatePersonal: (personal: Partial<ResumeData['personal']>) => void;

  // Experience
  addExperience: () => void;
  updateExperience: (id: string, data: Partial<ExperienceEntry>) => void;
  removeExperience: (id: string) => void;
  reorderExperience: (ids: string[]) => void;

  // Education
  addEducation: () => void;
  updateEducation: (id: string, data: Partial<EducationEntry>) => void;
  removeEducation: (id: string) => void;

  // Skills
  addSkillGroup: () => void;
  updateSkillGroup: (id: string, data: Partial<SkillGroup>) => void;
  removeSkillGroup: (id: string) => void;

  // Projects
  addProject: () => void;
  updateProject: (id: string, data: Partial<ProjectEntry>) => void;
  removeProject: (id: string) => void;

  // Certifications
  addCertification: () => void;
  updateCertification: (id: string, data: Partial<CertificationEntry>) => void;
  removeCertification: (id: string) => void;

  // Section order
  updateSectionOrder: (order: ResumeData['sectionOrder']) => void;

  // Saving state
  markSaved: () => void;
  setSaving: (saving: boolean) => void;
}

function markDirty(state: { isDirty: boolean }): Partial<ResumeStore> {
  return { isDirty: true };
}

export const useResumeStore = create<ResumeStore>()(
  subscribeWithSelector((set) => ({
    resume: null,
    isDirty: false,
    isSaving: false,

    setResume: (resume) => set({ resume, isDirty: false }),

    updateTitle: (title) =>
      set((state) => ({
        resume: state.resume ? { ...state.resume, title } : null,
        ...markDirty(state),
      })),

    updateSettings: (settings) =>
      set((state) => ({
        resume: state.resume
          ? { ...state.resume, settings: { ...state.resume.settings, ...settings } }
          : null,
        ...markDirty(state),
      })),

    updatePersonal: (personal) =>
      set((state) => ({
        resume: state.resume
          ? {
              ...state.resume,
              data: {
                ...state.resume.data,
                personal: { ...state.resume.data.personal, ...personal },
              },
            }
          : null,
        ...markDirty(state),
      })),

    addExperience: () =>
      set((state) => {
        if (!state.resume) return {};
        const newEntry: ExperienceEntry = {
          id: generateId(),
          company: '',
          position: '',
          location: '',
          startDate: '',
          endDate: '',
          isCurrent: false,
          bullets: [''],
        };
        return {
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              experience: [...state.resume.data.experience, newEntry],
            },
          },
          ...markDirty(state),
        };
      }),

    updateExperience: (id, data) =>
      set((state) => ({
        resume: state.resume
          ? {
              ...state.resume,
              data: {
                ...state.resume.data,
                experience: state.resume.data.experience.map((e) =>
                  e.id === id ? { ...e, ...data } : e,
                ),
              },
            }
          : null,
        ...markDirty(state),
      })),

    removeExperience: (id) =>
      set((state) => ({
        resume: state.resume
          ? {
              ...state.resume,
              data: {
                ...state.resume.data,
                experience: state.resume.data.experience.filter((e) => e.id !== id),
              },
            }
          : null,
        ...markDirty(state),
      })),

    reorderExperience: (ids) =>
      set((state) => {
        if (!state.resume) return {};
        const map = new Map(state.resume.data.experience.map((e) => [e.id, e]));
        return {
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              experience: ids.map((id) => map.get(id)!).filter(Boolean),
            },
          },
          ...markDirty(state),
        };
      }),

    addEducation: () =>
      set((state) => {
        if (!state.resume) return {};
        const newEntry: EducationEntry = {
          id: generateId(),
          institution: '',
          degree: '',
          field: '',
          location: '',
          startDate: '',
          endDate: '',
        };
        return {
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              education: [...state.resume.data.education, newEntry],
            },
          },
          ...markDirty(state),
        };
      }),

    updateEducation: (id, data) =>
      set((state) => ({
        resume: state.resume
          ? {
              ...state.resume,
              data: {
                ...state.resume.data,
                education: state.resume.data.education.map((e) =>
                  e.id === id ? { ...e, ...data } : e,
                ),
              },
            }
          : null,
        ...markDirty(state),
      })),

    removeEducation: (id) =>
      set((state) => ({
        resume: state.resume
          ? {
              ...state.resume,
              data: {
                ...state.resume.data,
                education: state.resume.data.education.filter((e) => e.id !== id),
              },
            }
          : null,
        ...markDirty(state),
      })),

    addSkillGroup: () =>
      set((state) => {
        if (!state.resume) return {};
        const newGroup: SkillGroup = { id: generateId(), category: '', items: [] };
        return {
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              skills: [...state.resume.data.skills, newGroup],
            },
          },
          ...markDirty(state),
        };
      }),

    updateSkillGroup: (id, data) =>
      set((state) => ({
        resume: state.resume
          ? {
              ...state.resume,
              data: {
                ...state.resume.data,
                skills: state.resume.data.skills.map((s) =>
                  s.id === id ? { ...s, ...data } : s,
                ),
              },
            }
          : null,
        ...markDirty(state),
      })),

    removeSkillGroup: (id) =>
      set((state) => ({
        resume: state.resume
          ? {
              ...state.resume,
              data: {
                ...state.resume.data,
                skills: state.resume.data.skills.filter((s) => s.id !== id),
              },
            }
          : null,
        ...markDirty(state),
      })),

    addProject: () =>
      set((state) => {
        if (!state.resume) return {};
        const newProject: ProjectEntry = {
          id: generateId(),
          name: '',
          description: '',
          url: '',
          technologies: [],
          bullets: [''],
        };
        return {
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              projects: [...state.resume.data.projects, newProject],
            },
          },
          ...markDirty(state),
        };
      }),

    updateProject: (id, data) =>
      set((state) => ({
        resume: state.resume
          ? {
              ...state.resume,
              data: {
                ...state.resume.data,
                projects: state.resume.data.projects.map((p) =>
                  p.id === id ? { ...p, ...data } : p,
                ),
              },
            }
          : null,
        ...markDirty(state),
      })),

    removeProject: (id) =>
      set((state) => ({
        resume: state.resume
          ? {
              ...state.resume,
              data: {
                ...state.resume.data,
                projects: state.resume.data.projects.filter((p) => p.id !== id),
              },
            }
          : null,
        ...markDirty(state),
      })),

    addCertification: () =>
      set((state) => {
        if (!state.resume) return {};
        const newCert: CertificationEntry = {
          id: generateId(),
          name: '',
          issuer: '',
          date: '',
          url: '',
        };
        return {
          resume: {
            ...state.resume,
            data: {
              ...state.resume.data,
              certifications: [...state.resume.data.certifications, newCert],
            },
          },
          ...markDirty(state),
        };
      }),

    updateCertification: (id, data) =>
      set((state) => ({
        resume: state.resume
          ? {
              ...state.resume,
              data: {
                ...state.resume.data,
                certifications: state.resume.data.certifications.map((c) =>
                  c.id === id ? { ...c, ...data } : c,
                ),
              },
            }
          : null,
        ...markDirty(state),
      })),

    removeCertification: (id) =>
      set((state) => ({
        resume: state.resume
          ? {
              ...state.resume,
              data: {
                ...state.resume.data,
                certifications: state.resume.data.certifications.filter((c) => c.id !== id),
              },
            }
          : null,
        ...markDirty(state),
      })),

    updateSectionOrder: (sectionOrder) =>
      set((state) => ({
        resume: state.resume
          ? { ...state.resume, data: { ...state.resume.data, sectionOrder } }
          : null,
        ...markDirty(state),
      })),

    markSaved: () => set({ isDirty: false, isSaving: false }),
    setSaving: (isSaving) => set({ isSaving }),
  })),
);
