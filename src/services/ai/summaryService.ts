// AI Summary Service - uses OpenAI-style mock with local fallback
// In production, replace OPENAI_API_KEY with your actual key

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
const OPENAI_API_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY ?? '';

export const generateSummary = async (content: string): Promise<string> => {
  if (!content.trim()) return '';

  // Try OpenAI if API key is set
  if (OPENAI_API_KEY) {
    try {
      const response = await fetch(OPENAI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: 'You are a helpful assistant. Summarize the following note content in 2-3 concise sentences. Be direct and informative.',
            },
            { role: 'user', content },
          ],
          max_tokens: 150,
          temperature: 0.5,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        return data.choices?.[0]?.message?.content?.trim() ?? localSummary(content);
      }
    } catch (error) {
      console.warn('OpenAI API failed, using local summary:', error);
    }
  }

  // Fallback: local extractive summary
  return localSummary(content);
};

const localSummary = (content: string): string => {
  const sentences = content
    .replace(/\n+/g, ' ')
    .split(/[.!?]+/)
    .map(s => s.trim())
    .filter(s => s.length > 20);

  if (sentences.length === 0) return content.slice(0, 200);
  if (sentences.length <= 2) return sentences.join('. ') + '.';

  // Score sentences by word frequency
  const words = content.toLowerCase().split(/\s+/);
  const wordFreq: Record<string, number> = {};
  words.forEach(w => { wordFreq[w] = (wordFreq[w] ?? 0) + 1; });

  const scored = sentences.map(sentence => ({
    sentence,
    score: sentence
      .toLowerCase()
      .split(/\s+/)
      .reduce((acc, w) => acc + (wordFreq[w] ?? 0), 0),
  }));

  const top = scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map(s => s.sentence);

  return top.join('. ') + '.';
};
