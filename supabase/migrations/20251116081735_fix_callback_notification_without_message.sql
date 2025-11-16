/*
  # Fix callback notification - remove message field
  
  1. Changes
    - Update notify_telegram function to not use message field for callbacks
    - callback_requests table only has: name, phone, status
  
  2. Security
    - Maintains SECURITY DEFINER execution
*/

-- Update function without message field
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
        'phone', NEW.phone,
        'email', NEW.email,
        'preferred_time', NEW.preferred_time
      )
    );
  ELSIF TG_TABLE_NAME = 'callback_requests' THEN
    payload := jsonb_build_object(
      'type', 'callback',
      'data', jsonb_build_object(
        'name', NEW.name,
        'phone', NEW.phone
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