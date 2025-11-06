import type { Project } from "../types/project";
import baseProjects from "../data/projects.json";
import baseCategories from "../data/categories.json";
import about from "../data/about.json";
import contact from "../data/contact.json";
import user from "../data/user.json";
import content from "../data/content.json";

// 🔹 In-memory mock veriler (runtime'da güncellenebilir)
let projects = [...(baseProjects as Project[])];
let categories = [...baseCategories];

// ⚡ Simüle edilmiş gecikme
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

console.log("✅ PortfolioService yüklendi");

// ===============================
// 📁 PROJECTS
// ===============================

// 🔹 Tüm projeleri getir
export const getProjects = async (): Promise<Project[]> => {
  await sleep(200);
  return projects;
};

// 🔹 Yeni proje ekle (mock)
export const addProject = async (formData: any): Promise<Project> => {
  console.log("🟢 addProject çağrıldı (mock mod):", formData);
  await sleep(500);

  const newProject: Project = {
    id: Date.now(),
    title: formData.title || "Yeni Proje",
    summary: formData.summary || "Henüz açıklama girilmedi.",
    body: formData.body || "",
    category_id: Number(formData.category_id) || 1,
    category:
      categories.find((c) => c.id === Number(formData.category_id)) ||
      categories[0],
    url_github: formData.url_github || "",
    url_live: formData.url_live || "",
    featured: formData.featured === "1" || formData.featured === true,
    started_at: formData.started_at || "",
    ended_at: formData.ended_at || "",
    cover:
      typeof formData.cover === "string"
        ? formData.cover
        : formData.cover?.name || "",
    gallery: formData.gallery
      ? Array.from(formData.gallery).map((f: any) => f.name)
      : [],
  };

  projects.push(newProject);
  return newProject;
};

// 🔹 Proje ID’sine göre detay getir
export const getProjectById = async (id: number) => {
  console.log("🟢 getProjectById çağrıldı:", id);
  await sleep(300);

  const project = projects.find((p) => p.id === id);
  if (!project) throw new Error(`Proje bulunamadı (id: ${id})`);
  return project;
};

// 🔹 Proje sil
export const deleteProject = async (id: number) => {
  console.log("🗑️ Mock silme işlemi:", id);
  await sleep(300);
  projects = projects.filter((p) => p.id !== id);
  return { success: true };
};

// ===============================
// 📂 CATEGORIES
// ===============================

// 🔹 Kategorileri getir
export const getCategories = async (): Promise<{ id: number; name: string }[]> => {
  await sleep(200);
  return categories;
};

// 🔹 Yeni kategori ekle (mock)
export const addCategory = async (name: string) => {
  console.log("🟢 addCategory çağrıldı:", name);
  await sleep(300);

  const newCategory = { id: Date.now(), name };
  categories.push(newCategory);
  return newCategory;
};

// ===============================
// 👤 USER / PROFILE / ABOUT / CONTACT
// ===============================

// 🔹 Mock profil verisi
export const getProfile = async () => {
  await new Promise((res) => setTimeout(res, 300));
  return {
    id: 1,
    name: "Emre Şahin",
    email: "emre@example.com",
    role: "Admin",
    avatar: "https://i.pravatar.cc/150?img=3",
    summary: "Full-stack developer passionate about building scalable systems.",
    created_at: "2025-01-01",
  };
};


// 🔹 Mock: Hakkımda verisini getir
export const getAboutData = async () => {
  await sleep(300);
  return about;
};

// 🔹 Mock: İletişim verisi
export const getContactData = async () => {
  await sleep(300);
  return contact;
};

// 🔹 Mock: Admin kullanıcı bilgileri
export const getUserProfile = async () => {
  await sleep(300);
  return user;
};



export const getHomeContent = async () => {
  await new Promise((res) => setTimeout(res, 200));
  return content.home; // ✅ artık veri döner
};

export const updateHomeContent = async (newContent: any) => {
  console.log("🟢 updateHomeContent (mock):", newContent);
  await new Promise((res) => setTimeout(res, 400));
  // mock: normalde burada API'ye gönderilirdi
  return { success: true, data: newContent };
};


import messages from "../data/messages.json";

// ...

export const getMessages = async () => {
  console.log("📨 getMessages çağrıldı (mock)");
  await new Promise((res) => setTimeout(res, 300));
  return messages;
};
