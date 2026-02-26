import { Note } from '../../types';

// Mock AI summary – replace with real OpenAI or on-device model
export const aiService = {
  generateSummary: async (note: Note): Promise<string> => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const text = `${note.title} ${note.content}`;
    if (!text.trim()) return 'No content to summarize.';

    // Simple extractive summary: first 2 sentences or first 150 chars
    const sentences = text
      .replace(/\n+/g, ' ')
      .split(/(?<=[.!?])\s+/)
      .filter(Boolean);

    if (sentences.length <= 2) {
      return text.length > 150 ? text.slice(0, 150) + '…' : text;
    }

    const summary = sentences.slice(0, 2).join(' ');
    return summary.length > 200 ? summary.slice(0, 200) + '…' : summary;
  },

  extractTagSuggestions: async (content: string): Promise<string[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    // Keyword extraction: most frequent significant words
    const words = content
      .toLowerCase()
      .replace(/[^a-zA-Z\s]/g, '')
      .split(/\s+/)
      .filter((w) => w.length > 4);

    const freq: Record<string, number> = {};
    for (const word of words) {
      freq[word] = (freq[word] ?? 0) + 1;
    }

    return Object.entries(freq)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([word]) => word);
  },
};
