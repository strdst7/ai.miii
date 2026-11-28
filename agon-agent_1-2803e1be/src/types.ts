export interface LearningModule {
  id: number;
  code: string;
  title: string;
  phase: string;
  duration_label: string;
  status: string;
  summary: string;
  deliverable: string;
  what_worked: string;
  what_didnt: string;
  tools_used: string;
  sort_order: number;
}

export interface Certificate {
  id: number;
  title: string;
  issuer: string;
  issued_date: string;
  sort_date: string;
  verification_status: string;
  missing_from_aimirah: boolean;
  is_latest: boolean;
  credential_url: string;
  badge_image_url: string;
  category: string;
  notes: string;
}

export interface ProjectItem {
  id: number;
  code: string;
  title: string;
  domain: string;
  module_code: string;
  summary: string;
  architecture_notes: string;
  lessons_learned: string;
  tech_stack: string;
  live_url: string;
  repo_url: string;
  status: string;
  featured: boolean;
}

export interface LearningResource {
  id: number;
  title: string;
  provider: string;
  category: string;
  cost: string;
  module_code: string;
  url: string;
  why_chosen: string;
  rating_verdict: string;
}

export interface FieldNote {
  id: number;
  title: string;
  published_date: string;
  platform: string;
  category: string;
  what_worked: string;
  what_failed: string;
  key_lesson: string;
  external_url: string;
  read_time: string;
}

export interface InquiryItem {
  id: number;
  name: string;
  email: string;
  topic: string;
  message: string;
  created_at: string;
}
