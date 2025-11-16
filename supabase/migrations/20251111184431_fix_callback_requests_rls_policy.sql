/*
  # Fix callback requests RLS policy for INSERT

  1. Changes
    - Drop the existing "Anyone can submit callback request" policy
    - Create a new specific INSERT policy for anonymous users
    - This ensures anonymous users can insert callback requests without issues

  2. Security
    - Allow anonymous users to INSERT callback requests
    - Maintain existing SELECT policy for authenticated users
*/

-- Drop the existing policy
DROP POLICY IF EXISTS "Anyone can submit callback request" ON callback_requests;

-- Create a specific INSERT policy for anonymous users
CREATE POLICY "Anonymous users can submit callback requests"
  ON callback_requests
  FOR INSERT
  TO anon
  WITH CHECK (true);