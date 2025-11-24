export enum ViewState {
  HOME = 'home',
  SERVICES = 'services',
  ABOUT = 'about',
  LIFETIME_DEAL = 'lifetime-deal',
  REFERRAL = 'referral',
  WRITINGS = 'writings',
  CONTACT = 'contact',
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
}

export interface Message {
  id: string;
  role: "user" | "model";
  text: string;
}

export interface TelegramUser {
  id: number;
  first_name: string;
  username?: string;
  photo_url?: string;
}

export interface SyllabusItem {
  week: string;
  title: string;
  subtitle: string;
  desc: string;
  action: string;
}
