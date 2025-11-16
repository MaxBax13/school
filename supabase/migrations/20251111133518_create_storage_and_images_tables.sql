/*
  # Create storage buckets and images tables

  1. Storage Buckets
    - Create `gallery` bucket for gallery images
    - Create `certificates` bucket for certificate images
    - Configure public access for both buckets
  
  2. New Tables
    - `gallery_images`
      - `id` (uuid, primary key)
      - `image_url` (text, not null) - URL to image in storage
      - `display_order` (integer) - Order of display
      - `created_at` (timestamptz)
    
    - `certificate_images`
      - `id` (uuid, primary key)
      - `image_url` (text, not null) - URL to image in storage
      - `display_order` (integer) - Order of display
      - `created_at` (timestamptz)
  
  3. Security
    - Enable RLS on both tables
    - Public can read images
    - Only authenticated users can insert/update/delete
*/

INSERT INTO storage.buckets (id, name, public)
VALUES ('gallery', 'gallery', true), ('certificates', 'certificates', true)
ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS gallery_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url text NOT NULL,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS certificate_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url text NOT NULL,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE certificate_images ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view gallery images"
  ON gallery_images
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert gallery images"
  ON gallery_images
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update gallery images"
  ON gallery_images
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete gallery images"
  ON gallery_images
  FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Anyone can view certificate images"
  ON certificate_images
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert certificate images"
  ON certificate_images
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update certificate images"
  ON certificate_images
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete certificate images"
  ON certificate_images
  FOR DELETE
  TO authenticated
  USING (true);
