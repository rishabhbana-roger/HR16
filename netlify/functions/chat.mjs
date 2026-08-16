import OpenAI from 'openai'

const systemPrompt = `You are an HR assistant. Scope: leave, payroll, benefits, and HR policies. Answer concisely and politely. If a user asks something outside HR scope, politely redirect them to HR support or provide a short guidance and suggest contacting HR.`

const fallback = "Thanks for reaching out. For demo purposes I'm running in offline mode. Please contact HR@company.com for sensitive inquiries. Meanwhile: leave is processed via the Leave page, payroll runs biweekly."

export default async (req) => {
  let body
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: 'invalid request body' }, { status: 400 })
  }

  const { message, history } = body || {}
  if (!message) {
    return Response.json({ error: 'message required' }, { status: 400 })
  }

  try {
    const openai = new OpenAI()
    const messages = [
      { role: 'system', content: systemPrompt },
      ...((history || []).map(h => ({ role: h.role, content: h.content }))),
      { role: 'user', content: message },
    ]
    const completion = await openai.chat.completions.create({
      model: 'gpt-5-mini',
      messages,
    })
    const reply = completion.choices?.[0]?.message?.content
    return Response.json({ reply: reply || fallback })
  } catch (err) {
    console.error('AI Gateway error:', err?.message || err)
    return Response.json({ reply: fallback })
  }
}

export const config = {
  path: '/api/chat',
}
