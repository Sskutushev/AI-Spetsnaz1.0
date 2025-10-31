import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // 1. Проверяем, что это POST-запрос
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ message: `Method ${req.method} Not Allowed` });
  }

  try {
    // 2. Получаем данные из тела запроса
    const { name, email, company, service, employees, problem } = req.body;

    // 3. Получаем секретные ключи из переменных окружения
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    // 4. Проверяем, что ключи существуют
    if (!botToken || !chatId) {
      console.error('TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not defined in .env.local');
      return res.status(500).json({ message: 'Server configuration error.' });
    }

    // 5. Формируем красивое сообщение для Telegram
    const text = [
      `*Новая заявка с сайта AI-Spetsnaz!*`,
      `--------------------------------------`,
      `*Имя:* ${name || 'не указано'}`,
      `*Email:* ${email || 'не указано'}`,
      `*Компания:* ${company || 'не указано'}`,
      `*Услуга:* ${service || 'не указана'}`,
      `*Сотрудников в отделе:* ${employees || 'не указано'}`,
      `--------------------------------------`,
      `*Описание проблемы:*`,
      `${problem || 'не указано'}`
    ].join('\n');

    // 6. Готовим URL для запроса к Telegram API
    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;

    // 7. Отправляем запрос в Telegram
    const telegramApiResponse = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: text,
        parse_mode: 'Markdown',
      }),
    });

    const telegramResponseData = await telegramApiResponse.json();

    // 8. Проверяем ответ от Telegram
    if (!telegramApiResponse.ok || !telegramResponseData.ok) {
      console.error('Telegram API Error:', telegramResponseData);
      return res.status(500).json({ message: 'Failed to send message to Telegram.' });
    }

    // 9. Если все успешно, отправляем ответ 200 OK
    return res.status(200).json({ message: 'Message sent successfully' });

  } catch (error) {
    // 10. В случае любой другой ошибки, логируем ее
    console.error('Internal Server Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
}