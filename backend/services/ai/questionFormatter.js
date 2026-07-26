import { v4 as uuidv4 } from 'uuid';

export const formatQuestionToSchema = (item, index, language = 'javascript', difficulty = 'MEDIUM', category = 'Algorithms') => {
  const options = (item.options || []).map((opt, optIndex) => {
    const optId = opt.id || String.fromCharCode(65 + optIndex); // 'A', 'B', 'C', 'D'
    return {
      id: optId,
      text: opt.text || String(opt),
      isCorrect: opt.isCorrect !== undefined ? Boolean(opt.isCorrect) : String(item.correctAnswer).trim() === String(optId).trim(),
      key: String(optIndex + 1),
    };
  });

  const hints = Array.isArray(item.hints) && item.hints.length > 0 ? item.hints : [item.explanation || 'Analyze edge cases carefully.'];

  const testCases = Array.isArray(item.testCases) && item.testCases.length > 0
    ? item.testCases
    : [{ input: item.sampleInput || '', output: item.sampleOutput || '', isHidden: false }];

  return {
    _id: item.id || `ai_q_${Date.now()}_${index}_${uuidv4().substring(0, 4)}`,
    title: item.title || `AI Coding Challenge #${index + 1}`,
    description: item.description || 'Solve the code puzzle.',
    starterCode: item.starterCode || '',
    programmingLanguage: (item.programmingLanguage || language).toLowerCase(),
    difficulty: (item.difficulty || difficulty).toUpperCase(),
    category: item.category || category,
    options,
    correctAnswer: String(item.correctAnswer).trim(),
    explanation: item.explanation || 'Step-by-step logic explanation.',
    constraints: Array.isArray(item.constraints) ? item.constraints : ['Execution time < 1s'],
    sampleInput: item.sampleInput || '',
    sampleOutput: item.sampleOutput || '',
    testCases,
    hints,
    tags: Array.isArray(item.tags) ? item.tags : [language.toLowerCase(), difficulty.toLowerCase()],
  };
};

export const formatQuestionsList = (items, language, difficulty, category) => {
  return items.map((item, index) => formatQuestionToSchema(item, index, language, difficulty, category));
};

export default { formatQuestionToSchema, formatQuestionsList };
