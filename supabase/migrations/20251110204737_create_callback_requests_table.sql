/*
  # Create callback requests table

  1. New Tables
    - `callback_requests`
      - `id` (uuid, primary key)
      - `name` (text, not null) - Client name
      - `phone` (text, not null) - Client phone number
      - `created_at` (timestamptz) - Request timestamp
      - `status` (text) - Request status (pending, contacted, completed)
  
  2. Security
    - Enable RLS on `callback_requests` table
    - Add policy for anonymous users to insert callback requests
    - Add policy for authenticated admins to view all requests
*/

CREATE TABLE IF NOT EXISTS callback_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE callback_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit callback request"
  ON callback_requests
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view callback requests"
  ON callback_requests
  FOR SELECT
  TO authenticated
  USING (true);
