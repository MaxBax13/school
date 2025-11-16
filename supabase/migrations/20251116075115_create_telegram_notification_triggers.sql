/*
  # Add Telegram notification triggers

  1. Changes
    - Create function to send notifications via edge function
    - Add trigger on bookings table to notify on new booking
    - Add trigger on callback_requests table to notify on new callback request
  
  2. Security
    - Function uses service role to call edge function
    - Triggers execute automatically on INSERT operations
*/

-- Function to notify via Telegram edge function
CREATE OR REPLACE FUNCTION notify_telegram()
RETURNS trigger AS $$
DECLARE
  payload json;
  function_url text;
BEGIN
  function_url := current_setting('app.supabase_url') || '/functions/v1/telegram-notify';
  
  IF TG_TABLE_NAME = 'bookings' THEN
    payload := json_build_object(
      'type', 'booking',
      'data', json_build_object(
        'parent_name', NEW.parent_name,
        'child_name', NEW.child_name,
        'child_age', NEW.child_age,
        'phone', NEW.phone,
        'email', NEW.email,
        'preferred_time', NEW.preferred_time
      )
    );
  ELSIF TG_TABLE_NAME = 'callback_requests' THEN
    payload := json_build_object(
      'type', 'callback',
      'data', json_build_object(
        'name', NEW.name,
        'phone', NEW.phone,
        'message', NEW.message
      )
    );
  END IF;

  PERFORM
    net.http_post(
      url := function_url,
      headers := json_build_object(
        'Content-Type', 'application/json',
        'Authorization', 'Bearer ' || current_setting('app.service_role_key')
      )::jsonb,
      body := payload::jsonb
    );
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new bookings
DROP TRIGGER IF EXISTS on_booking_created ON bookings;
CREATE TRIGGER on_booking_created
  AFTER INSERT ON bookings
  FOR EACH ROW
  EXECUTE FUNCTION notify_telegram();

-- Trigger for new callback requests
DROP TRIGGER IF EXISTS on_callback_created ON callback_requests;
CREATE TRIGGER on_callback_created
  AFTER INSERT ON callback_requests
  FOR EACH ROW
  EXECUTE FUNCTION notify_telegram();
