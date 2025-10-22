export interface Category {
  id: number;
  name: string;
}

export interface Project {
  id: number;
  title: string;
  summary?: string;
  body?: string;
  slug?: string;

  category_id?: number;
  category?: Category;

  featured?: boolean;
  started_at?: string;
  ended_at?: string;

  url_github?: string;
  url_live?: string;

  cover?: string;
  gallery?: string[];

  // API veya mock'tan gelen ekstra alanlar
  created_at?: string;
  updated_at?: string;
}
