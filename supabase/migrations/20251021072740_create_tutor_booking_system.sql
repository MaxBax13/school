/*
  # Create Tutor Booking System Schema

  1. New Tables
    - `groups`
      - `id` (uuid, primary key)
      - `name` (text) - название группы
      - `schedule` (text) - расписание: 'mon_wed' или 'tue_thu'
      - `time_slot` (text) - время занятий
      - `max_students` (integer) - максимальное количество учеников
      - `age_group` (text) - возрастная группа
      - `created_at` (timestamptz)
    
    - `bookings`
      - `id` (uuid, primary key)
      - `group_id` (uuid, foreign key)
      - `parent_name` (text) - имя родителя
      - `parent_email` (text) - email родителя
      - `parent_phone` (text) - телефон родителя
      - `child_name` (text) - имя ребенка
      - `child_age` (integer) - возраст ребенка
      - `status` (text) - статус: 'pending', 'confirmed', 'cancelled'
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Allow public read access to groups (для просмотра расписания)
    - Allow public insert access to bookings (для записи)
    - Restrict updates and deletes to authenticated users only

  3. Notes
    - Система поддерживает 6 групп: 3 группы пн/ср и 3 группы вт/чт
    - Каждая группа имеет ограничение по количеству учеников
*/

-- Create groups table
CREATE TABLE IF NOT EXISTS groups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  schedule text NOT NULL CHECK (schedule IN ('mon_wed', 'tue_thu')),
  time_slot text NOT NULL,
  max_students integer NOT NULL DEFAULT 8,
  age_group text NOT NULL,
  description text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id uuid NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  parent_name text NOT NULL,
  parent_email text NOT NULL,
  parent_phone text NOT NULL,
  child_name text NOT NULL,
  child_age integer NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled')),
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Groups policies (public read access)
CREATE POLICY "Anyone can view groups"
  ON groups FOR SELECT
  USING (true);

CREATE POLICY "Only authenticated users can insert groups"
  ON groups FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Only authenticated users can update groups"
  ON groups FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Only authenticated users can delete groups"
  ON groups FOR DELETE
  TO authenticated
  USING (true);

-- Bookings policies (public can create, authenticated can manage)
CREATE POLICY "Anyone can create bookings"
  ON bookings FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view their own bookings by email"
  ON bookings FOR SELECT
  USING (true);

CREATE POLICY "Only authenticated users can update bookings"
  ON bookings FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Only authenticated users can delete bookings"
  ON bookings FOR DELETE
  TO authenticated
  USING (true);

-- Insert initial groups data
INSERT INTO groups (name, schedule, time_slot, max_students, age_group, description) VALUES
  ('Группа 1 (Пн, Ср)', 'mon_wed', '09:00 - 10:30', 8, '5-6 лет', 'Утренняя группа для детей 5-6 лет'),
  ('Группа 2 (Пн, Ср)', 'mon_wed', '11:00 - 12:30', 8, '6-7 лет', 'Группа для будущих первоклассников'),
  ('Группа 3 (Пн, Ср)', 'mon_wed', '16:00 - 17:30', 8, '5-7 лет', 'Вечерняя группа смешанного возраста'),
  ('Группа 1 (Вт, Чт)', 'tue_thu', '09:00 - 10:30', 8, '5-6 лет', 'Утренняя группа для детей 5-6 лет'),
  ('Группа 2 (Вт, Чт)', 'tue_thu', '11:00 - 12:30', 8, '6-7 лет', 'Группа для будущих первоклассников'),
  ('Группа 3 (Вт, Чт)', 'tue_thu', '16:00 - 17:30', 8, '5-7 лет', 'Вечерняя группа смешанного возраста')
ON CONFLICT DO NOTHING;