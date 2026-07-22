/**
 * Calculates estimated reading time in minutes for given text content.
 * Standard adult reading speed is ~200 words per minute.
 */
export function calculateReadingTime(content: string | (string | number | undefined | null)[]): number {
  let fullText = '';

  if (Array.isArray(content)) {
    fullText = content.filter(Boolean).join(' ');
  } else if (typeof content === 'string') {
    fullText = content;
  }

  // Strip HTML tags if any and split by whitespace
  const cleanText = fullText.replace(/<[^>]*>/g, '').trim();
  const wordCount = cleanText ? cleanText.split(/\s+/).length : 0;

  return Math.max(1, Math.ceil(wordCount / 200));
}
