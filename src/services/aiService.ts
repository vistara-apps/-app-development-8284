import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.VITE_OPENROUTER_API_KEY || process.env.VITE_OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateMarketInsight(marketTitle: string, marketDescription: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are an expert prediction market analyst. Provide concise, actionable insights for prediction markets.'
        },
        {
          role: 'user',
          content: `Analyze this prediction market and provide key factors to consider:
          
Title: ${marketTitle}
Description: ${marketDescription}

Please provide:
1. Key factors that could influence the outcome
2. Current sentiment indicators
3. Recommended position size (low/medium/high confidence)
4. Historical context if relevant

Keep response under 150 words and actionable.`
        }
      ],
      max_tokens: 200,
      temperature: 0.7
    });

    return response.choices[0]?.message?.content || 'Unable to generate insight at this time.';
  } catch (error) {
    console.error('Error generating AI insight:', error);
    return 'AI insight temporarily unavailable. Please try again later.';
  }
}

export async function generateTrendSummary(markets: any[]): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a prediction market trend analyst. Summarize key trends and opportunities.'
        },
        {
          role: 'user',
          content: `Analyze these trending prediction markets and identify key trends:
          
${markets.map(m => `- ${m.title} (${m.category}, ${m.odds.yes}% Yes)`).join('\n')}

Provide a brief trend summary highlighting:
1. Which categories are most active
2. Notable sentiment patterns
3. Potential opportunities

Keep under 100 words.`
        }
      ],
      max_tokens: 150,
      temperature: 0.7
    });

    return response.choices[0]?.message?.content || 'Trend analysis temporarily unavailable.';
  } catch (error) {
    console.error('Error generating trend summary:', error);
    return 'Trend analysis temporarily unavailable. Please try again later.';
  }
}