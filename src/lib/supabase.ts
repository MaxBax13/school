import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Group {
  id: string;
  name: string;
  schedule: 'mon_wed' | 'tue_thu';
  time_slot: string;
  max_students: number;
  age_group: string;
  description: string;
  created_at: string;
}

export interface Booking {
  id: string;
  group_id: string;
  parent_name: string;
  parent_email: string;
  parent_phone: string;
  child_name: string;
  child_age: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  created_at: string;
}
