const recipient = 'Luxcc2019@mail.ru'
const studies = new Set(['Шум', 'Вибрация', 'Микроклимат', 'Освещённость', 'Несколько факторов'])
const reply = (message: string, status: number) => Response.json({ message }, { status })
const unavailable = 'Не удалось отправить запрос. Повторите попытку или напишите на Luxcc2019@mail.ru.'

export async function POST(request: Request) {
  if (request.headers.get('sec-fetch-site') === 'cross-site' ||
      request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return reply('Недопустимый формат запроса.', 415)
  }
  const reader = request.body?.getReader()
  if (!reader) return reply('Заполните поля формы.', 400)

  try {
    const decoder = new TextDecoder()
    let raw = ''
    let size = 0
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > 16_384) {
        await reader.cancel()
        return reply('Запрос слишком большой.', 413)
      }
      raw += decoder.decode(value, { stream: true })
    }
    let data: unknown
    try { data = JSON.parse(raw + decoder.decode()) } catch {
      return reply('Не удалось прочитать поля формы.', 400)
    }
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      return reply('Заполните поля формы.', 400)
    }
    const fields = data as Record<string, unknown>
    const field = (key: string) => typeof fields[key] === 'string' ? fields[key].trim() : ''
    const organization = field('organization')
    const name = field('name')
    const email = field('email')
    const study = field('study')
    const comment = field('comment')
    if (!organization || organization.length > 160 || !name || name.length > 120 ||
        email.length > 254 || !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email) ||
        !studies.has(study) || comment.length > 2000) {
      return reply('Проверьте контактные данные, направление исследования и длину комментария.', 422)
    }

    const key = process.env.RESEND_API_KEY
    const from = process.env.CONTACT_FROM_EMAIL
    if (!key || !from) return reply(unavailable, 503)
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: email,
        subject: 'ПРОФРИСК — запрос на лабораторные исследования',
        text: `Организация: ${organization}\nКонтактное лицо: ${name}\nПочта: ${email}\nИсследование: ${study}\n\nКомментарий:\n${comment || '—'}`,
      }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!response.ok) return reply(unavailable, 502)
    return reply('Запрос отправлен. Лаборатория ответит на указанную почту.', 200)
  } catch {
    return reply(unavailable, 502)
  }
}
