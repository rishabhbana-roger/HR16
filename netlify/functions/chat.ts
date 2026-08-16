import { Handler } from "@netlify/functions";
import { OpenAIClient, AzureKeyCredential } from "@azure/openai";

const endpoint = process.env.AZURE_OPENAI_ENDPOINT;
const apiKey = process.env.AZURE_OPENAI_API_KEY;
const deployment = process.env.AZURE_OPENAI_DEPLOYMENT;

const systemPrompt = `You are an HR assistant. Scope: leave, payroll, benefits, and HR policies. Answer concisely and politely. If a user asks something outside HR scope, politely redirect them to HR support or provide a short guidance and suggest contacting HR.`;

const handler: Handler = async (event) => {
  try {
    const body = event.body ? JSON.parse(event.body) : {};
    const { message, history } = body;
    if (!message) return { statusCode: 400, body: JSON.stringify({ error: "message required" }) };

    if (endpoint && apiKey && deployment) {
      const client = new OpenAIClient(endpoint, new AzureKeyCredential(apiKey));
      const messages = [
        { role: "system", content: systemPrompt },
        ...((history || []).map((h: any) => ({ role: h.role, content: h.content })) ),
        { role: "user", content: message }
      ];

      const result = await client.getChatCompletions(deployment, { messages });
      const reply = result.choices?.[0]?.message?.content || "";
      return { statusCode: 200, body: JSON.stringify({ reply }) };
    }

    // fallback canned reply
    const fallback = "Thanks for reaching out. For demo purposes I'm running in offline mode. Please contact HR@company.com for sensitive inquiries. Meanwhile: leave is processed via the Leave page, payroll runs biweekly.";
    return { statusCode: 200, body: JSON.stringify({ reply: fallback }) };
  } catch (err: any) {
    console.error("Function error:", err?.message || err);
    return { statusCode: 500, body: JSON.stringify({ error: "server error" }) };
  }
};

export { handler };
