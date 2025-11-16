/*
  # Create analytics trackers table

  1. New Tables
    - `analytics_trackers`
      - `id` (uuid, primary key)
      - `name` (text) - название счетчика (например "Яндекс.Метрика")
      - `script_code` (text) - код счетчика для вставки
      - `is_active` (boolean) - включен ли счетчик
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on `analytics_trackers` table
    - Add policy for public read access (счетчики нужны на публичной странице)
    - Add policies for authenticated users to manage trackers
*/

CREATE TABLE IF NOT EXISTS analytics_trackers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  script_code text NOT NULL,
  is_active boolean DEFAULT true NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE analytics_trackers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active trackers"
  ON analytics_trackers
  FOR SELECT
  USING (is_active = true);

CREATE POLICY "Authenticated users can view all trackers"
  ON analytics_trackers
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert trackers"
  ON analytics_trackers
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update trackers"
  ON analytics_trackers
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete trackers"
  ON analytics_trackers
  FOR DELETE
  TO authenticated
  USING (true);