/*
  # Create orders table

  1. New Tables
    - `orders`
      - `id` (uuid, primary key)
      - `customer_id` (uuid, foreign key)
      - `chef_id` (uuid, foreign key)
      - `dish_id` (uuid, foreign key)
      - `quantity` (integer)
      - `total_price` (numeric)
      - `status` (text)
      - `delivery_address` (text)
      - `notes` (text)
      - `order_time` (timestamp)
      - `estimated_delivery` (timestamp)
      - `actual_delivery` (timestamp)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `orders` table
    - Add policies for customers and chefs to manage their orders
*/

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

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Customers can read their own orders"
  ON orders
  FOR SELECT
  TO authenticated
  USING (customer_id = auth.uid());

CREATE POLICY "Chefs can read orders for their dishes"
  ON orders
  FOR SELECT
  TO authenticated
  USING (chef_id = auth.uid());

CREATE POLICY "Customers can create orders"
  ON orders
  FOR INSERT
  TO authenticated
  WITH CHECK (customer_id = auth.uid());

CREATE POLICY "Chefs can update order status"
  ON orders
  FOR UPDATE
  TO authenticated
  USING (chef_id = auth.uid());

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS orders_customer_id_idx ON orders(customer_id);
CREATE INDEX IF NOT EXISTS orders_chef_id_idx ON orders(chef_id);
CREATE INDEX IF NOT EXISTS orders_status_idx ON orders(status);
CREATE INDEX IF NOT EXISTS orders_order_time_idx ON orders(order_time);