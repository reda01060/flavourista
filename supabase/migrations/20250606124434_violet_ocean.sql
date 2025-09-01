/*
  # Create dishes table

  1. New Tables
    - `dishes`
      - `id` (uuid, primary key)
      - `name` (text)
      - `name_ar` (text) - Arabic name
      - `description` (text)
      - `description_ar` (text) - Arabic description
      - `price` (numeric)
      - `image_url` (text)
      - `category` (text)
      - `cuisine` (text)
      - `age_groups` (text array)
      - `chef_id` (uuid, foreign key)
      - `rating` (numeric)
      - `reviews_count` (integer)
      - `preparation_time` (integer) - in minutes
      - `ingredients` (text array)
      - `allergens` (text array)
      - `is_vegetarian` (boolean)
      - `is_vegan` (boolean)
      - `is_gluten_free` (boolean)
      - `available` (boolean)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `dishes` table
    - Add policies for reading dishes and chef management
*/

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
  rating numeric DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
  reviews_count integer DEFAULT 0 CHECK (reviews_count >= 0),
  preparation_time integer NOT NULL CHECK (preparation_time > 0),
  ingredients text[] DEFAULT '{}',
  allergens text[] DEFAULT '{}',
  is_vegetarian boolean DEFAULT false,
  is_vegan boolean DEFAULT false,
  is_gluten_free boolean DEFAULT false,
  available boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE dishes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read available dishes"
  ON dishes
  FOR SELECT
  TO authenticated
  USING (available = true);

CREATE POLICY "Chefs can manage their own dishes"
  ON dishes
  FOR ALL
  TO authenticated
  USING (chef_id = auth.uid());

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS dishes_chef_id_idx ON dishes(chef_id);
CREATE INDEX IF NOT EXISTS dishes_cuisine_idx ON dishes(cuisine);
CREATE INDEX IF NOT EXISTS dishes_category_idx ON dishes(category);
CREATE INDEX IF NOT EXISTS dishes_available_idx ON dishes(available);