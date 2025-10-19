// types.ts

// Using 'as const' to create a readonly object, and typeof to get the value types for Role
export const ROLES = {
  ARTIST: 'Artista',
  JURY: 'Jurado',
  ADMIN: 'Admin',
  GUEST: 'Invitado',
} as const;

export type Role = typeof ROLES[keyof typeof ROLES];

// User object, aligned with Auth0's structure
export interface User {
  sub: string; // subject, the unique identifier from Auth0
  name: string;
  email: string;
  picture?: string; // profile picture URL
  role: Role;
}


export enum SongStatus {
  PENDING = 'Pendiente',
  APPROVED = 'Aprobada',
  REJECTED = 'Rechazada',
  FINALIST = 'Finalista',
}

export interface JuryScore {
  juryId: string; // Auth0 sub
  score: number; // Score from 1-10
}


export interface Song {
  id: number;
  title: string;
  artist: string;
  imageUrl: string;
  audioUrl: string;
  description: string;
  status: SongStatus;
  publicScore: number;
  publicVoteCount: number;
  submittedBy: string; // Auth0 sub
  castingCode: string; // e.g., "26001"
  castingStageId: number | null;
  juryScores: JuryScore[];
}

export interface NewsArticle {
  id: number;
  title: string;
  summary: string;
  content: string;
  imageUrl: string;
  date: string; // ISO 8601 format
}

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error';
}

export interface ProgramLogo {
  id: number;
  name: string;
  logoUrl: string;
  linkUrl?: string; // Optional link for video
  isLive: boolean;
}

export interface CastingStage {
  id: number;
  name: string;
}

export interface Affiliate {
  id: number;
  name: string;
  logoUrl: string;
  linkUrl: string;
}

export interface MerchItem {
  id: number;
  name: string;
  imageUrl: string;
  linkUrl: string;
  price: number;
}