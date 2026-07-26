import buildEasyPrompt from './easy.js';
import buildMediumPrompt from './medium.js';
import buildHardPrompt from './hard.js';

export const SUPPORTED_LANGUAGES = ['c', 'cpp', 'java', 'python', 'javascript', 'sql'];
export const SUPPORTED_DIFFICULTIES = ['EASY', 'MEDIUM', 'HARD', 'EXPERT', 'RADIANT'];
export const SUPPORTED_CATEGORIES = [
  'Arrays',
  'Strings',
  'Linked Lists',
  'Stacks',
  'Queues',
  'Trees',
  'Graphs',
  'Dynamic Programming',
  'Recursion',
  'Searching',
  'Sorting',
  'Greedy',
  'Mathematics',
  'OOP',
  'DBMS',
  'Operating Systems',
  'Computer Networks',
  'Algorithms',
  'General',
];

/**
 * Whitelist Sanitizer to neutralize prompt injection vectors
 */
export const sanitizeInput = (val, whitelist, fallback) => {
  if (!val || typeof val !== 'string') return fallback;
  const cleaned = val.trim();
  const match = whitelist.find((w) => w.toLowerCase() === cleaned.toLowerCase());
  return match || fallback;
};

export const buildPrompt = ({ language = 'javascript', difficulty = 'MEDIUM', category = 'Algorithms', count = 10 }) => {
  const safeLang = sanitizeInput(language, SUPPORTED_LANGUAGES, 'javascript');
  const safeDiff = sanitizeInput(difficulty, SUPPORTED_DIFFICULTIES, 'MEDIUM');
  const safeCat = sanitizeInput(category, SUPPORTED_CATEGORIES, 'Algorithms');

  switch (safeDiff.toUpperCase()) {
    case 'EASY':
      return buildEasyPrompt(safeLang, safeCat, count);
    case 'HARD':
    case 'EXPERT':
    case 'RADIANT':
      return buildHardPrompt(safeLang, safeCat, count);
    case 'MEDIUM':
    default:
      return buildMediumPrompt(safeLang, safeCat, count);
  }
};

export default {
  SUPPORTED_LANGUAGES,
  SUPPORTED_DIFFICULTIES,
  SUPPORTED_CATEGORIES,
  sanitizeInput,
  buildPrompt,
};
