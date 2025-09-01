import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Enhanced Database types
export interface User {
  id: string;
  email: string;
  full_name: string;
  role: 'customer' | 'chef' | 'admin';
  phone?: string;
  city?: string;
  age?: number;
  age_group?: 'childhood' | 'teenagers' | 'youth' | 'middle_age' | 'senior';
  catering_name?: string;
  specialty?: string;
  experience?: '<1' | '1-5' | '5+';
  areas?: string;
  certifications?: string;
  certification_pdf_url?: string;
  social_media?: string;
  avatar_url?: string;
  favorites?: string[]; // Array of dish IDs
  favorite_chefs?: string[]; // Array of chef IDs
  created_at: string;
  updated_at: string;
}

export interface Dish {
  id: string;
  name: string;
  name_ar: string;
  description: string;
  description_ar: string;
  price: number;
  image_url: string;
  category: string;
  cuisine: string;
  age_groups: string[];
  chef_id: string;
  chef_name: string;
  rating: number;
  reviews_count: number;
  preparation_time: number;
  ingredients: string[];
  allergens: string[];
  is_vegetarian: boolean;
  is_vegan: boolean;
  is_gluten_free: boolean;
  available: boolean;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  customer_id: string;
  chef_id: string;
  dish_id: string;
  quantity: number;
  total_price: number;
  status: 'pending' | 'accepted' | 'preparing' | 'ready' | 'on_way' | 'delivered' | 'cancelled';
  delivery_address: string;
  notes?: string;
  order_time: string;
  estimated_delivery?: string;
  actual_delivery?: string;
  created_at: string;
  updated_at: string;
}

export interface CartItem {
  id: string;
  user_id: string;
  dish_id: string;
  quantity: number;
  created_at: string;
}

export interface ChatMessage {
  id: string;
  user_id: string;
  message: string;
  response?: string;
  message_type: 'user' | 'bot';
  session_id: string;
  created_at: string;
}