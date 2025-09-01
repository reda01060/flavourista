/*
  # Complete Flavourista Database Schema

  1. New Tables
    - Enhanced `users` table with all required fields
    - `dishes` table with complete dish information
    - `orders` table for order management
    - `reviews` table for dish and chef reviews
    - `cart_items` table for shopping cart
    - `favorites` table for user favorites

  2. Security
    - Enable RLS on all tables
    - Add comprehensive policies for all user roles
    - Secure data access patterns

  3. Storage
    - Buckets for dish images and chef certifications
*/

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create storage buckets
INSERT INTO storage.buckets (id, name, public) VALUES 
  ('dish-images', 'dish-images', true),
  ('certifications', 'certifications', false)
ON CONFLICT (id) DO NOTHING;

-- Enhanced users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  full_name text NOT NULL,
  role text NOT NULL CHECK (role IN ('customer', 'chef', 'admin')),
  phone text,
  city text,
  age integer,
  age_group text CHECK (age_group IN ('childhood', 'teenagers', 'youth', 'middle_age', 'senior')),
  catering_name text,
  specialty text,
  experience text CHECK (experience IN ('<1', '1-5', '5+')),
  areas text,
  certifications text,
  certification_pdf_url text,
  social_media text,
  avatar_url text,
  approved boolean DEFAULT NULL, -- NULL for customers, true/false for chefs
  favorites text[] DEFAULT '{}',
  favorite_chefs text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Dishes table
CREATE TABLE IF NOT EXISTS dishes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  name_ar text NOT NULL,
  description text NOT NULL,
  description_ar text NOT NULL,
  price numeric NOT NULL CHECK (price > 0),
  image_url text NOT NULL,
  category text NOT NULL,
  cuisine text NOT NULL,
  age_groups text[] DEFAULT '{}',
  chef_id uuid REFERENCES users(id) ON DELETE CASCADE,
  chef_name text NOT NULL,
  rating numeric DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
  reviews_count integer DEFAULT 0 CHECK (reviews_count >= 0),
  preparation_time integer NOT NULL CHECK (preparation_time > 0),
  ingredients text[] DEFAULT '{}',
  allergens text[] DEFAULT '{}',
  is_vegetarian boolean DEFAULT false,
  is_vegan boolean DEFAULT false,
  is_gluten_free boolean DEFAULT false,
  available boolean DEFAULT true,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid REFERENCES users(id) ON DELETE CASCADE,
  chef_id uuid REFERENCES users(id) ON DELETE CASCADE,
  dish_id uuid REFERENCES dishes(id) ON DELETE CASCADE,
  quantity integer NOT NULL CHECK (quantity > 0),
  total_price numeric NOT NULL CHECK (total_price > 0),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'preparing', 'ready', 'on_way', 'delivered', 'cancelled')),
  delivery_address text NOT NULL,
  notes text,
  order_time timestamptz DEFAULT now(),
  estimated_delivery timestamptz,
  actual_delivery timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  dish_id uuid REFERENCES dishes(id) ON DELETE CASCADE,
  chef_id uuid REFERENCES users(id) ON DELETE CASCADE,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text,
  created_at timestamptz DEFAULT now()
);

-- Cart items table
CREATE TABLE IF NOT EXISTS cart_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  dish_id uuid REFERENCES dishes(id) ON DELETE CASCADE,
  quantity integer NOT NULL CHECK (quantity > 0),
  created_at timestamptz DEFAULT now()
);

-- Favorites table (alternative to arrays in users table)
CREATE TABLE IF NOT EXISTS favorites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  dish_id uuid REFERENCES dishes(id) ON DELETE CASCADE,
  chef_id uuid REFERENCES users(id) ON DELETE CASCADE,
  type text NOT NULL CHECK (type IN ('dish', 'chef')),
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, dish_id, type),
  UNIQUE(user_id, chef_id, type)
);

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE dishes ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can read own data" ON users FOR SELECT TO authenticated USING (auth.uid() = id);
CREATE POLICY "Users can update own data" ON users FOR UPDATE TO authenticated USING (auth.uid() = id);
CREATE POLICY "Users can insert own data" ON users FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);
CREATE POLICY "Admins can read all users" ON users FOR SELECT TO authenticated USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);

-- Dishes policies
CREATE POLICY "Anyone can read approved dishes" ON dishes FOR SELECT TO authenticated USING (status = 'approved' AND available = true);
CREATE POLICY "Chefs can manage their dishes" ON dishes FOR ALL TO authenticated USING (chef_id = auth.uid());
CREATE POLICY "Admins can manage all dishes" ON dishes FOR ALL TO authenticated USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);

-- Orders policies
CREATE POLICY "Customers can read their orders" ON orders FOR SELECT TO authenticated USING (customer_id = auth.uid());
CREATE POLICY "Chefs can read their orders" ON orders FOR SELECT TO authenticated USING (chef_id = auth.uid());
CREATE POLICY "Customers can create orders" ON orders FOR INSERT TO authenticated WITH CHECK (customer_id = auth.uid());
CREATE POLICY "Chefs can update order status" ON orders FOR UPDATE TO authenticated USING (chef_id = auth.uid());

-- Reviews policies
CREATE POLICY "Anyone can read reviews" ON reviews FOR SELECT TO authenticated;
CREATE POLICY "Users can create reviews" ON reviews FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can update own reviews" ON reviews FOR UPDATE TO authenticated USING (user_id = auth.uid());

-- Cart policies
CREATE POLICY "Users can manage own cart" ON cart_items FOR ALL TO authenticated USING (user_id = auth.uid());

-- Favorites policies
CREATE POLICY "Users can manage own favorites" ON favorites FOR ALL TO authenticated USING (user_id = auth.uid());

-- Storage policies
CREATE POLICY "Anyone can view dish images" ON storage.objects FOR SELECT USING (bucket_id = 'dish-images');
CREATE POLICY "Chefs can upload dish images" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'dish-images' AND auth.role() = 'authenticated');
CREATE POLICY "Chefs can view certifications" ON storage.objects FOR SELECT USING (bucket_id = 'certifications' AND auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY "Chefs can upload certifications" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'certifications' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Create indexes
CREATE INDEX IF NOT EXISTS users_role_idx ON users(role);
CREATE INDEX IF NOT EXISTS users_city_idx ON users(city);
CREATE INDEX IF NOT EXISTS dishes_chef_id_idx ON dishes(chef_id);
CREATE INDEX IF NOT EXISTS dishes_cuisine_idx ON dishes(cuisine);
CREATE INDEX IF NOT EXISTS dishes_category_idx ON dishes(category);
CREATE INDEX IF NOT EXISTS dishes_status_idx ON dishes(status);
CREATE INDEX IF NOT EXISTS orders_customer_id_idx ON orders(customer_id);
CREATE INDEX IF NOT EXISTS orders_chef_id_idx ON orders(chef_id);
CREATE INDEX IF NOT EXISTS orders_status_idx ON orders(status);
CREATE INDEX IF NOT EXISTS reviews_dish_id_idx ON reviews(dish_id);
CREATE INDEX IF NOT EXISTS reviews_chef_id_idx ON reviews(chef_id);

-- Insert sample data
INSERT INTO users (id, email, full_name, role, city, specialty, experience, areas, catering_name, approved) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'chef.ahmed@example.com', 'Ahmed Hassan', 'chef', 'Cairo', 'Egyptian Cuisine', '5+', 'Downtown Cairo, Zamalek', 'Hassan Kitchen', true),
  ('550e8400-e29b-41d4-a716-446655440002', 'chef.fatma@example.com', 'Fatma Mohamed', 'chef', 'Alexandria', 'Traditional Egyptian', '1-5', 'Alexandria, North Coast', 'Fatma Home Kitchen', true),
  ('550e8400-e29b-41d4-a716-446655440003', 'chef.omar@example.com', 'Omar Khaled', 'chef', 'Giza', 'Seafood', '5+', 'Giza, Dokki', 'Omar Seafood House', true),
  ('550e8400-e29b-41d4-a716-446655440004', 'admin@flavourista.com', 'Admin User', 'admin', 'Cairo', NULL, NULL, NULL, NULL, NULL)
ON CONFLICT (email) DO NOTHING;

INSERT INTO dishes (id, name, name_ar, description, description_ar, price, image_url, category, cuisine, age_groups, chef_id, chef_name, preparation_time, ingredients, status) VALUES
  ('650e8400-e29b-41d4-a716-446655440001', 'Kebab & Kofta', 'كباب وكفتة', 'Grilled meat kebab and kofta Egyptian style', 'كباب ولحم كفتة مشوية على الطريقة المصرية', 180, 'https://i.postimg.cc/nhFZVQTn/59512012f9486f43ac27420fcf3e4d9a.jpg', 'Main Dishes', 'Egyptian', '{"youth", "middle_age"}', '550e8400-e29b-41d4-a716-446655440001', 'Ahmed Hassan', 35, '{"Ground beef", "Lamb", "Spices", "Onions"}', 'approved'),
  ('650e8400-e29b-41d4-a716-446655440002', 'Okra Stew with Meat', 'بامية باللحم', 'Traditional Egyptian okra stew with tender meat', 'طبق البامية المصري التقليدي مع اللحم الطري', 140, 'https://i.postimg.cc/PrFtrQVT/IMG-20250414-WA0076.jpg', 'Main Dishes', 'Egyptian', '{"middle_age", "senior"}', '550e8400-e29b-41d4-a716-446655440002', 'Fatma Mohamed', 45, '{"Okra", "Beef", "Tomato sauce", "Garlic", "Coriander"}', 'approved'),
  ('650e8400-e29b-41d4-a716-446655440003', 'Grilled Salmon', 'سلمون مشوي', 'Fresh grilled salmon with herbs and lemon', 'سلمون مشوي طازج مع الأعشاب والليمون', 220, 'https://i.postimg.cc/cH6pzpZ3/IMG-20250414-WA0078.jpg', 'Main Dishes', 'Seafood', '{"middle_age", "senior"}', '550e8400-e29b-41d4-a716-446655440003', 'Omar Khaled', 25, '{"Salmon fillet", "Herbs", "Lemon", "Olive oil"}', 'approved'),
  ('650e8400-e29b-41d4-a716-446655440004', 'Mini Burgers', 'برجر صغير', 'Delicious mini burgers perfect for kids', 'برجر صغير لذيذ مثالي للأطفال', 85, 'https://assets-eu-01.kc-usercontent.com/559bb7d3-88a4-01c1-79a3-dd4d5b2d2bb0/2c94bce6-d052-470b-a8f0-1e34c5a11186/Mini%20Burgers_Landscape-7.jpg?w=1200&q=85&auto=format&lossless=1', 'Main Dishes', 'Western', '{"childhood"}', '550e8400-e29b-41d4-a716-446655440001', 'Ahmed Hassan', 20, '{"Ground beef", "Mini buns", "Cheese", "Lettuce"}', 'approved'),
  ('650e8400-e29b-41d4-a716-446655440005', 'Lentil Soup', 'شوربة عدس', 'Nutritious and comforting lentil soup', 'شوربة عدس مغذية ومريحة', 45, 'https://i.postimg.cc/mgb25nHZ/f3baee2547cfb036ec5afd5a38b7735e.jpg', 'Soups', 'Egyptian', '{"senior", "middle_age"}', '550e8400-e29b-41d4-a716-446655440002', 'Fatma Mohamed', 30, '{"Red lentils", "Onions", "Carrots", "Cumin", "Lemon"}', 'approved')
ON CONFLICT (id) DO NOTHING;