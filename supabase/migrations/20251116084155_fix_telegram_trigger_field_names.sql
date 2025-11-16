/*
  # Fix Telegram notification trigger field names

  1. Changes
    - Update notify_telegram function to use correct field names from bookings table
    - Use parent_phone instead of phone
    - Use parent_email instead of email
    - Remove preferred_time field (doesn't exist in bookings)
  
  2. Notes
    - This fixes the "record new has no field phone" error
*/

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
        'phone', NEW.parent_phone,
        'email', NEW.parent_email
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