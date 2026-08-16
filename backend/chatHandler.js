const { OpenAIClient, AzureKeyCredential } = require("@azure/openai");
require("dotenv").config();

const endpoint = process.env.AZURE_OPENAI_ENDPOINT;
const apiKey = process.env.AZURE_OPENAI_API_KEY;
const deployment = process.env.AZURE_OPENAI_DEPLOYMENT;

const systemPrompt = `You are an HR assistant. Scope: leave, payroll, benefits, and HR policies. Answer concisely and politely. If a user asks something outside HR scope, politely redirect them to HR support or provide a short guidance and suggest contacting HR.`;

async function azureReply(message, history) {
  if (!endpoint || !apiKey || !deployment) {
    return null;
  }
  const client = new OpenAIClient(endpoint, new AzureKeyCredential(apiKey));
  const messages = [
    { role: "system", content: systemPrompt },
    ...history.map(h => ({ role: h.role, content: h.content })),
    { role: "user", content: message }
  ];

  const result = await client.getChatCompletions(deployment, {
    messages
  });

  const reply = result.choices?.[0]?.message?.content;
  return reply || null;
}

async function getReply(message, history) {
  try {
    const r = await azureReply(message, history || []);
    if (r) return r;
  } catch (err) {
    console.error("Azure OpenAI error:", err?.message || err);
  }

  // Fallback canned reply for demo
  return "Thanks for reaching out. For demo purposes I'm running in offline mode. Please contact HR@company.com for sensitive inquiries. Meanwhile: leave is processed via the Leave page, payroll runs biweekly.";
}

module.exports = { getReply };
