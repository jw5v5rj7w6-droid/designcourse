import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types for our data models
export type Student = {
  id: string;
  name: string;
  email: string;
  attendance: boolean[];
  grade: number | null;
  created_at?: string;
};

export type SyllabusItem = {
  id: string;
  week: number;
  topic: string;
  readings: string;
  notes: string;
  assignments?: string;
  created_at?: string;
};

export type Assignment = {
  id: string;
  title: string;
  description: string;
  due_date: string;
  is_ai_generated: boolean;
  created_at?: string;
};

export type Note = {
  id: string;
  content: string;
  tags: string[];
  created_at?: string;
};
