/*
  # Fix RLS policies for INSERT operations

  1. Changes
    - Fix bookings table: Replace ALL policy with specific INSERT policy
    - Fix groups table: Replace ALL policy with specific INSERT policy
    - This ensures all tables have proper INSERT policies

  2. Security
    - Allow anonymous users to INSERT bookings
    - Allow authenticated users to INSERT groups
    - Maintain all existing SELECT, UPDATE, DELETE policies
*/

-- Fix bookings table
DROP POLICY IF EXISTS "Anyone can create bookings" ON bookings;

CREATE POLICY "Anonymous users can create bookings"
  ON bookings
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Fix groups table  
DROP POLICY IF EXISTS "Only authenticated users can insert groups" ON groups;

CREATE POLICY "Authenticated users can insert groups"
  ON groups
  FOR INSERT
  TO authenticated
  WITH CHECK (true);