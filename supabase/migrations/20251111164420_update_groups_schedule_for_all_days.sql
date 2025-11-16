/*
  # Update groups table to support all days of the week

  1. Changes
    - Drop the old check constraint that limits schedule to 'mon_wed' or 'tue_thu'
    - Update existing data to use comma-separated day codes
    - The schedule column will now store a comma-separated list of day codes:
      'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'
    - Example: 'mon,wed,fri' for Monday, Wednesday, Friday

  2. Data Migration
    - 'mon_wed' becomes 'mon,wed'
    - 'tue_thu' becomes 'tue,thu'
*/

-- Drop the old check constraint
ALTER TABLE groups DROP CONSTRAINT IF EXISTS groups_schedule_check;

-- Update existing data
UPDATE groups 
SET schedule = 'mon,wed' 
WHERE schedule = 'mon_wed';

UPDATE groups 
SET schedule = 'tue,thu' 
WHERE schedule = 'tue_thu';
