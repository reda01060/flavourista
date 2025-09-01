/*
  # Create users table for Flavourista

  1. New Tables
    - `users`
      - `id` (uuid, primary key)
      - `email` (text, unique)
      - `full_name` (text)
      - `role` (text) - 'customer', 'chef', or 'admin'
      - `phone` (text)
      - `city` (text)
      - `age_group` (text) - for customers
      - `catering_name` (text) - for chefs
      - `specialty` (text) - for chefs
      - `experience` (text) - for chefs
      - `areas` (text) - for chefs
      - `certifications` (text) - for chefs
      - `social_media` (text) - for chefs
      - `avatar_url` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `users` table
    - Add policy for users to read and update their own data
*/

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  full_name text NOT NULL,
  role text NOT NULL CHECK (role IN ('customer', 'chef', 'admin')),
  phone text,
  city text,
  age_group text CHECK (age_group IN ('childhood', 'teenagers', 'youth', 'middle_age', 'senior')),
  catering_name text,
  specialty text,
  experience text CHECK (experience IN ('<1', '1-5', '5+')),
  areas text,
  certifications text,
  social_media text,
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own data"
  ON users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own data"
  ON users
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own data"
  ON users
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);