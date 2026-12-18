import rawProjects from './projects.json';
import amProjects from './projects.am.json';
import { mediaUrl } from './media';

export type ArchitectureProject = {
  id: string;
  title: string;
  coverImage: string;
  images: string[];
  description: string;
  year: string;
  client: string;
  type: string;
  cost: string;
  location: string;
  challenges: string;
  tags: string[];
};

export type ProjectGroupId = 'church' | 'housing' | 'healthEducation' | 'commercialCivic';

export const projectGroups: Array<{ id: ProjectGroupId; types: string[] }> = [
  { id: 'church', types: ['Church'] },
  { id: 'housing', types: ['Apartment', 'Residential', 'mixed-use', 'Mmixed-use'] },
  { id: 'healthEducation', types: ['Hospital', 'Clinic', 'School', 'Library'] },
  { id: 'commercialCivic', types: ['Office', 'Hotel', 'Museum', 'Fuel', 'Assembly'] },
];

type ProjectAmCopy = {
  title: string;
  description: string;
  challenges: string;
  location: string;
};

const amById = amProjects as Record<string, ProjectAmCopy>;

function withRemoteMedia(project: ArchitectureProject): ArchitectureProject {
  return {
    ...project,
    coverImage: mediaUrl(project.coverImage),
    images: (project.images || []).map((image) => mediaUrl(image)),
  };
}

export const architectureProjects = (rawProjects as ArchitectureProject[]).map(withRemoteMedia);

export function localizeProject(project: ArchitectureProject, locale = 'en'): ArchitectureProject {
  if (locale !== 'am') return project;
  const am = amById[project.id];
  if (!am) return project;
  return {
    ...project,
    title: am.title,
    description: am.description,
    challenges: am.challenges,
    location: am.location,
  };
}

export function getLocalizedProjects(locale = 'en'): ArchitectureProject[] {
  return architectureProjects
    .map((project) => localizeProject(project, locale))
    .sort((a, b) => {
      const yearDiff = Number(a.year) - Number(b.year);
      if (yearDiff !== 0) return yearDiff;
      return Number(a.id) - Number(b.id);
    });
}

const projectTypeLabels: Record<string, { en: string; am: string }> = {
  Apartment: { en: 'Apartment', am: 'አፓርታማ' },
  Assembly: { en: 'Assembly Hall', am: 'የስብሰባ አዳራሽ' },
  Church: { en: 'Church', am: 'ቤተ ክርስቲያን' },
  Clinic: { en: 'Clinic', am: 'ክሊኒክ' },
  Fuel: { en: 'Fuel Station', am: 'የነዳጅ ጣቢያ' },
  Hospital: { en: 'Hospital', am: 'ሆስፒታል' },
  Hotel: { en: 'Hotel', am: 'ሆቴል' },
  Library: { en: 'Library', am: 'ቤተ መጻሕፍት' },
  'mixed-use': { en: 'Mixed Use', am: 'ድብልቅ አጠቃቀም' },
  'Mmixed-use': { en: 'Mixed Use', am: 'ድብልቅ አጠቃቀም' },
  Museum: { en: 'Museum', am: 'ሙዚየም' },
  Office: { en: 'Office', am: 'ቢሮ' },
  Residential: { en: 'Residential', am: 'መኖሪያ' },
  School: { en: 'School', am: 'ትምህርት ቤት' },
};

const projectTagLabelsAm: Record<string, string> = {
  Buildings: 'ሕንፃዎች',
  Design: 'ንድፍ',
  Technology: 'ቴክኖሎጂ',
  Development: 'ልማት',
  Apartment: 'አፓርታማ',
  Home: 'ቤት',
  Church: 'ቤተ ክርስቲያን',
  'User & Faces': 'ተጠቃሚዎች እና ህዝብ',
  Communication: 'ግንኙነት',
  Community: 'ማኅበረሰብ',
  Cultural: 'ባህላዊ',
  Clinic: 'ክሊኒክ',
  Business: 'ንግድ',
  Hospital: 'ሆስፒታል',
  Hotel: 'ሆቴል',
  Library: 'ቤተ መጻሕፍት',
  'Mixed Use': 'ድብልቅ አጠቃቀም',
  'Cultural Center': 'የባህል ማዕከል',
  Restaurant: 'ምግብ ቤት',
  Museums: 'ሙዚየሞች',
  Office: 'ቢሮ',
  Administration: 'አስተዳደር',
  Residential: 'መኖሪያ',
  Document: 'ሰነድ',
  Renovation: 'እድሳት',
  Religious: 'ሃይማኖታዊ',
};

export function normalizeProjectType(type: string): string {
  return type.toLowerCase().replace(/^m+ixed/, 'mixed').replace(/\s+/g, '-');
}

export function getProjectTypeLabel(type: string, locale = 'en'): string {
  const labels = projectTypeLabels[type] ?? projectTypeLabels[normalizeProjectType(type)];
  if (!labels) return type;
  return locale === 'am' ? labels.am : labels.en;
}

export function getProjectCostLabel(cost: string, locale = 'en'): string {
  if (locale !== 'am') return cost;
  return cost.replace(/Billion/g, 'ቢሊዮን').replace(/Million/g, 'ሚሊዮን');
}

export function getProjectTagLabels(tags: string[], locale = 'en'): string[] {
  if (locale !== 'am') return tags;
  return tags.map((tag) => projectTagLabelsAm[tag] ?? tag);
}

export function getProjectGroupForType(type: string): ProjectGroupId | null {
  const normalized = normalizeProjectType(type);
  const match = projectGroups.find((group) =>
    group.types.some((candidate) => normalizeProjectType(candidate) === normalized),
  );
  return match?.id ?? null;
}

export function findProjectById(id: string, locale = 'en'): ArchitectureProject | undefined {
  const project = architectureProjects.find((item) => item.id === String(id));
  return project ? localizeProject(project, locale) : undefined;
}

export const featuredProjectIds = ['25', '21', '2', '8', '33', '20'];

export const featuredProjects = featuredProjectIds
  .map((id) => architectureProjects.find((project) => project.id === id))
  .filter(Boolean) as ArchitectureProject[];

export function getFeaturedProjects(locale = 'en'): ArchitectureProject[] {
  return featuredProjectIds
    .map((id) => architectureProjects.find((project) => project.id === id))
    .filter(Boolean)
    .map((project) => localizeProject(project as ArchitectureProject, locale));
}

export function getRelatedProjects(
  project: ArchitectureProject,
  locale = 'en',
  limit = 3,
): ArchitectureProject[] {
  const group = getProjectGroupForType(project.type);
  const pool = getLocalizedProjects(locale)
    .filter((candidate) => candidate.id !== project.id)
    .sort((a, b) => {
      const aSame = group && getProjectGroupForType(a.type) === group ? 1 : 0;
      const bSame = group && getProjectGroupForType(b.type) === group ? 1 : 0;
      if (aSame !== bSame) return bSame - aSame;
      return Number(b.year) - Number(a.year);
    });
  return pool.slice(0, limit);
}

export const projectTypes = [
  'Apartment',
  'Assembly',
  'Church',
  'Clinic',
  'Fuel',
  'Hospital',
  'Hotel',
  'Library',
  'mixed-use',
  'Museum',
  'Office',
  'Residential',
  'School',
];
