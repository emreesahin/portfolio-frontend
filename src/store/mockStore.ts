// src/store/mockStore.ts

export interface Category {
  id: number;
  name: string;
}

export interface Project {
  id: number;
  title: string;
  category_id?: number;
  category?: Category;
  featured?: boolean;
}

let categories: Category[] = [
  { id: 1, name: "Backend" },
  { id: 2, name: "Frontend" },
];

let projects: Project[] = [
  {
    id: 1,
    title: "Portfolio API",
    category_id: 1,
    category: { id: 1, name: "Backend" },
    featured: true,
  },
  {
    id: 2,
    title: "Portfolio Frontend",
    category_id: 2,
    category: { id: 2, name: "Frontend" },
    featured: false,
  },
];

// CATEGORY
export const getMockCategories = () => categories;

export const addMockCategory = (name: string) => {
  const newCat = { id: Date.now(), name };
  categories.push(newCat);
  return newCat;
};

// PROJECTS
export const getMockProjects = () => projects;

export const addMockProject = (project: Project) => {
  projects.push(project);
  return project;
};

export const deleteMockProject = (id: number) => {
  projects = projects.filter((p) => p.id !== id);
};

export const updateMockProject = (updated: Project) => {
  projects = projects.map((p) => (p.id === updated.id ? updated : p));
};
