const { OpenAIClient, AzureKeyCredential } = require('@azure/openai');

const endpoint = process.env.AZURE_OPENAI_ENDPOINT;
const apiKey = process.env.AZURE_OPENAI_API_KEY;
const deployment = process.env.AZURE_OPENAI_DEPLOYMENT;

const systemPrompt = `You are an HR assistant. Scope: leave, payroll, benefits, and HR policies. Answer concisely and politely. If a user asks something outside HR scope, politely redirect them to HR support or provide a short guidance and suggest contacting HR.`;

async function askAzure(message, history) {
  if (!endpoint || !apiKey || !deployment) return null;
  const client = new OpenAIClient(endpoint, new AzureKeyCredential(apiKey));
  const messages = [
    { role: 'system', content: systemPrompt },
    ...((history || []).map(h => ({ role: h.role, content: h.content }))),
    { role: 'user', content: message }
  ];
  const result = await client.getChatCompletions(deployment, { messages });
  return result.choices?.[0]?.message?.content || null;
}

exports.handler = async function(event) {
  try {
    const body = event.body ? JSON.parse(event.body) : {};
    const { message, history } = body;
    if (!message) return { statusCode: 400, body: JSON.stringify({ error: 'message required' }) };

    if (endpoint && apiKey && deployment) {
      try {
        const reply = await askAzure(message, history || []);
        return { statusCode: 200, body: JSON.stringify({ reply: reply || '' }) };
      } catch (err) {
        console.error('Azure error:', err?.message || err);
      }
    }

    const fallback = "Thanks for reaching out. For demo purposes I'm running in offline mode. Please contact HR@company.com for sensitive inquiries. Meanwhile: leave is processed via the Leave page, payroll runs biweekly.";
    return { statusCode: 200, body: JSON.stringify({ reply: fallback }) };
  } catch (err) {
    console.error('Function error:', err);
    return { statusCode: 500, body: JSON.stringify({ error: 'server error' }) };
  }
};
