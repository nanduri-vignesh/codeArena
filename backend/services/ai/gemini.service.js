import { GoogleGenerativeAI } from '@google/generative-ai';
import env from '../../config/env.js';
import logger from '../../config/logger.js';
import mockQuestionsList from '../../data/seedQuestions.js';
import { buildPrompt } from './promptTemplates/index.js';
import validateAIResponse from './responseValidator.js';
import { formatQuestionsList } from './questionFormatter.js';
import {
  recordAIRequest,
  recordAISuccess,
  recordAIFailure,
  recordCacheHit,
  recordCacheMiss,
  recordFallback,
  getAIMetrics,
} from './aiMetrics.js';

// In-Memory Question Cache Map
const questionCache = new Map();
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour TTL
const AI_TIMEOUT_MS = 8000; // 8 seconds maximum call duration

/**
 * Timeout wrapper for async execution
 */
const withTimeout = (promise, ms = AI_TIMEOUT_MS) => {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`Gemini API call timed out after ${ms}ms`));
    }, ms);

    promise
      .then((res) => {
        clearTimeout(timer);
        resolve(res);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
};

/**
 * Core Gemini API call with retries and model fallback
 */
const executeGeminiCall = async (prompt, primaryModelName, fallbackModelName) => {
  if (!env.GEMINI_API_KEY || env.GEMINI_API_KEY.includes('your_gemini_api_key')) {
    throw new Error('GEMINI_API_KEY is not configured in environment variables');
  }

  const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);
  let model = genAI.getGenerativeModel({ model: primaryModelName });

  let attempts = 0;
  const maxAttempts = 3;

  while (attempts < maxAttempts) {
    attempts++;
    try {
      if (attempts === 3 && fallbackModelName) {
        logger.info(`Switching to fallback Gemini model: ${fallbackModelName}`);
        model = genAI.getGenerativeModel({ model: fallbackModelName });
      }

      const result = await withTimeout(model.generateContent(prompt), AI_TIMEOUT_MS);
      const responseText = result.response.text();
      return responseText;
    } catch (error) {
      logger.warn(`Gemini API Attempt ${attempts} failed: ${error.message}`);
      if (attempts >= maxAttempts) throw error;
      // Exponential backoff pause
      await new Promise((r) => setTimeout(r, 500 * Math.pow(2, attempts)));
    }
  }

  throw new Error('All Gemini API retries exhausted');
};

/**
 * Main Question Generation Service Method for Battle Engine
 */
export const generateBattleQuestions = async ({
  language = 'javascript',
  difficulty = 'MEDIUM',
  category = 'Algorithms',
  count = 10,
}) => {
  recordAIRequest();
  const startTime = Date.now();
  const cacheKey = `${language.toLowerCase()}:${difficulty.toUpperCase()}:${category.toLowerCase()}`;

  // 1. Check In-Memory Cache
  if (questionCache.has(cacheKey)) {
    const cachedEntry = questionCache.get(cacheKey);
    if (Date.now() - cachedEntry.timestamp < CACHE_TTL_MS) {
      recordCacheHit();
      logger.info(`⚡ AI Cache Hit for key: [${cacheKey}]`);
      return cachedEntry.questions;
    } else {
      questionCache.delete(cacheKey);
    }
  }

  recordCacheMiss();

  try {
    const prompt = buildPrompt({ language, difficulty, category, count });
    const rawResponse = await executeGeminiCall(
      prompt,
      env.GEMINI_MODEL,
      env.GEMINI_MODEL_FALLBACK
    );

    const validation = validateAIResponse(rawResponse);
    if (!validation.isValid) {
      throw new Error(`AI Response Schema Validation Failed: ${validation.reason}`);
    }

    const formattedQuestions = formatQuestionsList(
      validation.parsedItems,
      language,
      difficulty,
      category
    );

    // Save to Cache
    questionCache.set(cacheKey, {
      questions: formattedQuestions,
      timestamp: Date.now(),
    });

    const duration = Date.now() - startTime;
    recordAISuccess(duration);
    logger.info(`✨ Gemini AI successfully generated ${formattedQuestions.length} questions in ${duration}ms`);

    return formattedQuestions;
  } catch (error) {
    recordAIFailure();
    recordFallback();
    logger.error(`⚠️ Gemini AI Generation Error: ${error.message}. Triggering seed fallback questions.`);

    // Return structured seed fallback questions filtered by language/difficulty
    const fallbackQuestions = formatQuestionsList(
      mockQuestionsList,
      language,
      difficulty,
      category
    );

    return fallbackQuestions;
  }
};

/**
 * Future Architecture Extension: AI-Powered Hint Generator
 */
export const generateAIHint = async (problemDescription, userCode) => {
  return 'Check edge cases with empty pointers or index bounds.';
};

/**
 * Future Architecture Extension: AI Code Evaluation
 */
export const evaluateAICode = async (code, language) => {
  return { isCorrect: true, score: 100, feedback: 'Code structure looks solid.' };
};

/**
 * Future Architecture Extension: AI Opponent Simulation
 */
export const simulateAIOpponent = async (difficulty) => {
  return { responseTimeSec: 15, accuracyRate: 0.85 };
};

export default {
  generateBattleQuestions,
  generateAIHint,
  evaluateAICode,
  simulateAIOpponent,
  getAIMetrics,
};
