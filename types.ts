
export interface Member {
  id: number;
  name: string;
  age: number;
  avatar: string;
  iamsBalance: number;
  skills: string[];
}

export interface Transaction {
  id: number;
  fromId: number;
  toId: number;
  amount: number;
  description: string;
  date: string;
}

export interface Engagement {
  id: number;
  type: 'Event' | 'Volunteer' | 'Purchase' | 'Workshop' | 'Blog' | 'Education';
  title: string;
  date: string;
}

export interface Club {
  id: string;
  name: string;
  purpose: string;
  color: string;
  members: number[]; // Array of member IDs
  subClubs?: Club[];
  projects?: Project[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  members: number[];
  businesses: string[]; // Array of business IDs
}

export interface Business {
  id: string;
  name: string;
  category: BusinessCategory;
  subCategory: string;
  offerings: string[];
  communityStory: string;
  reviews: Review[];
  events?: BusinessEvent[];
  blogs?: Blog[];
}

export interface Review {
  id: number;
  authorId: number;
  text: string;
  rating: number; // 1-5 stars
}

export interface BusinessEvent {
  id: number;
  name: string;
  date: string;
  description: string;
}

export interface Blog {
  id: number;
  title: string;
  author: string;
  content: string;
}

export type BusinessCategory = 'I AM WELL' | 'I AM NOURISHED' | 'I AM GROWN' | 'I AM CONNECTED' | 'I AM CONSCIOUS' | 'I AM SKILLED';

export type View = 'DASHBOARD' | 'CLUBS' | 'MARKETPLACE' | 'LOG_TRANSACTION';
