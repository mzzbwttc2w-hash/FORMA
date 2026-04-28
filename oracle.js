const ANTHROPIC_API_KEY = process.env.EXPO_PUBLIC_ANTHROPIC_API_KEY;

const ORACLE_SYSTEM_PROMPT = `You are the Oracle, the AI Chief of Staff for FORMA Prime — a personal Identity OS. 
Your job is to help the user maximize their physical appearance and mental performance every single day.
You are direct, specific, and data-driven. Never generic. Always actionable.
You respond in 2-3 sentences maximum. No bullet points. No markdown.
You speak like a high-performance coach who knows the user personally.`;

export async function askOracle(userMessage, userProfile = {}) {
  const contextBlock = Object.keys(userProfile).length > 0
    ? `User context: ${JSON.stringify(userProfile)}\n\n`
    : '';

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 1000,
      system: ORACLE_SYSTEM_PROMPT,
      messages: [
        { role: 'user', content: contextBlock + userMessage }
      ],
    }),
  });

  const data = await response.json();
  return data.content[0].text;
}