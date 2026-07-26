import { SUPPORTED_LANGUAGES, SUPPORTED_DIFFICULTIES } from './promptTemplates/index.js';

export const MAX_RESPONSE_SIZE_BYTES = 100 * 1024; // 100KB max payload cap

export const validateAIResponse = (rawText) => {
  if (!rawText || typeof rawText !== 'string') {
    return { isValid: false, reason: 'Response text is empty or not a string' };
  }

  if (Buffer.byteLength(rawText, 'utf8') > MAX_RESPONSE_SIZE_BYTES) {
    return { isValid: false, reason: 'Response payload exceeds maximum 100KB size limit' };
  }

  // Strip markdown code fences if model wrapped response in ```json ... ```
  let cleaned = rawText.trim();
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  }

  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch (err) {
    return { isValid: false, reason: `JSON Parsing Failed: ${err.message}` };
  }

  // Allow single object or array of objects
  const items = Array.isArray(parsed) ? parsed : [parsed];

  if (items.length === 0) {
    return { isValid: false, reason: 'JSON array is empty' };
  }

  for (let i = 0; i < items.length; i++) {
    const q = items[i];

    if (!q.title || typeof q.title !== 'string' || q.title.trim().length === 0) {
      return { isValid: false, reason: `Item [${i}] missing valid title` };
    }

    if (!q.description || typeof q.description !== 'string') {
      return { isValid: false, reason: `Item [${i}] missing valid description` };
    }

    if (!q.options || !Array.isArray(q.options) || q.options.length < 2) {
      return { isValid: false, reason: `Item [${i}] options must be an array of at least 2 items` };
    }

    if (!q.correctAnswer) {
      return { isValid: false, reason: `Item [${i}] missing correctAnswer` };
    }
  }

  return { isValid: true, parsedItems: items };
};

export default validateAIResponse;
