import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface NotificationPayload {
  type: 'booking' | 'callback';
  data: {
    parent_name?: string;
    child_name?: string;
    child_age?: string;
    phone?: string;
    email?: string;
    group_name?: string;
    schedule?: string;
    time_slot?: string;
    age_group?: string;
    name?: string;
    message?: string;
  };
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const TELEGRAM_BOT_TOKEN = Deno.env.get('TELEGRAM_BOT_TOKEN');
    const TELEGRAM_CHAT_ID = Deno.env.get('TELEGRAM_CHAT_ID');

    console.log('Bot token exists:', !!TELEGRAM_BOT_TOKEN);
    console.log('Chat ID exists:', !!TELEGRAM_CHAT_ID);

    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
      console.error('Missing Telegram configuration');
      return new Response(
        JSON.stringify({
          error: 'Telegram not configured',
          hasToken: !!TELEGRAM_BOT_TOKEN,
          hasChatId: !!TELEGRAM_CHAT_ID
        }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const payload: NotificationPayload = await req.json();
    console.log('Received payload:', payload);

    let message = '';

    if (payload.type === 'booking') {
      const scheduleText = payload.data.schedule === 'mon_wed'
        ? 'Понедельник, Среда'
        : payload.data.schedule === 'tue_thu'
        ? 'Вторник, Четверг'
        : 'Не указано';

      message = `🎓 Новая заявка на занятие\n\n` +
        `📚 Группа: ${payload.data.group_name || 'Не указано'}\n` +
        `📅 Расписание: ${scheduleText}\n` +
        `🕐 Время: ${payload.data.time_slot || 'Не указано'}\n` +
        `👶 Возраст группы: ${payload.data.age_group || 'Не указан'}\n\n` +
        `👤 Родитель: ${payload.data.parent_name || 'Не указано'}\n` +
        `👦 Ребенок: ${payload.data.child_name || 'Не указано'}\n` +
        `🎂 Возраст ребенка: ${payload.data.child_age || 'Не указан'}\n` +
        `📱 Телефон: ${payload.data.phone || 'Не указан'}\n` +
        `✉️ Email: ${payload.data.email || 'Не указан'}`;
    } else if (payload.type === 'callback') {
      message = `📞 Новая заявка на обратный звонок\n\n` +
        `👤 Имя: ${payload.data.name || 'Не указано'}\n` +
        `📱 Телефон: ${payload.data.phone || 'Не указан'}\n` +
        `💬 Сообщение: ${payload.data.message || 'Не указано'}`;
    }

    const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

    console.log('Sending to Telegram:', { chat_id: TELEGRAM_CHAT_ID, message_length: message.length });

    const response = await fetch(telegramUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'Markdown',
      }),
    });

    const responseText = await response.text();
    console.log('Telegram response:', response.status, responseText);

    if (!response.ok) {
      console.error('Telegram API error:', responseText);
      throw new Error(`Failed to send Telegram message: ${responseText}`);
    }

    return new Response(
      JSON.stringify({ success: true }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});