/*
  # Fix Telegram notification trigger with correct field names

  1. Changes
    - Update notify_telegram function to use correct field names
    - Use parent_phone, parent_email from bookings table
    - Keep hardcoded URL and auth token
  
  2. Field Mapping
    - bookings.parent_phone → data.phone
    - bookings.parent_email → data.email
    - Remove preferred_time (doesn't exist in bookings table)
*/

-- Drop existing function and recreate with correct fields
DROP FUNCTION IF EXISTS notify_telegram() CASCADE;

CREATE OR REPLACE FUNCTION notify_telegram()
RETURNS trigger AS $$
DECLARE
  payload jsonb;
  function_url text := 'https://vbfikbrhqbzlosrkfrci.supabase.co/functions/v1/telegram-notify';
BEGIN
  IF TG_TABLE_NAME = 'bookings' THEN
    payload := jsonb_build_object(
      'type', 'booking',
      'data', jsonb_build_object(
        'parent_name', NEW.parent_name,
        'child_name', NEW.child_name,
        'child_age', NEW.child_age,
        'phone', NEW.parent_phone,
        'email', COALESCE(NEW.parent_email, '')
      )
    );
  ELSIF TG_TABLE_NAME = 'callback_requests' THEN
    payload := jsonb_build_object(
      'type', 'callback',
      'data', jsonb_build_object(
        'name', NEW.name,
        'phone', NEW.phone,
        'message', COALESCE(NEW.message, '')
      )
    );
  END IF;

  PERFORM
    net.http_post(
      url := function_url,
      headers := jsonb_build_object(
        'Content-Type', 'application/json',
        'Authorization', 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZiZmlrYnJocWJ6bG9zcmtmcmNpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA5OTU5OTMsImV4cCI6MjA3NjU3MTk5M30.-ZAk_b-zhOgiyr89jap7rYavI6LBy6jkPajgtTEiURw'
      ),
      body := payload
    );
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Recreate triggers
DROP TRIGGER IF EXISTS on_booking_created ON bookings;
CREATE TRIGGER on_booking_created
  AFTER INSERT ON bookings
  FOR EACH ROW
  EXECUTE FUNCTION notify_telegram();

DROP TRIGGER IF EXISTS on_callback_created ON callback_requests;
CREATE TRIGGER on_callback_created
  AFTER INSERT ON callback_requests
  FOR EACH ROW
  EXECUTE FUNCTION notify_telegram();