/* global process */

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { name, phone } = req.body || {}
  if (!name || !phone) {
    return res.status(400).json({ error: 'Заповніть усі поля' })
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

  if (!botToken || !chatId) {
    return res.status(500).json({ error: 'Не налаштовані змінні оточення Telegram' })
  }

  const message = `⭐ Нове замовлення — Гучна Коляда\n\n👤 Ім'я: ${name}\n📞 Телефон: ${phone}`

  try {
    const tgResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
      }),
    })

    if (!tgResponse.ok) {
      const errText = await tgResponse.text()
      return res.status(502).json({ error: 'Помилка Telegram API', details: errText })
    }

    return res.status(200).json({ ok: true })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}
