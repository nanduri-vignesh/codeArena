export const buildHardPrompt = (language, category, count = 10) => {
  return `System: You are an expert competitive programming AI author.
Task: Generate ${count} HARD difficulty multiple-choice coding challenge questions in ${language.toUpperCase()} focused on the category "${category}".

Requirement Specifications:
1. Every question must test advanced dynamic programming, complex tree/graph traversal, concurrency, memory safety edge cases, or deep type system mechanics.
2. Provide starter code, clear constraints, sample input/output, detailed explanation, and 4 distinct options (A, B, C, D) with exactly 1 correct answer.
3. Include at least 2 test cases and 1 non-spoiler hint per question.
4. Output MUST be valid strict JSON formatted as a JSON array of question objects without markdown wrapping or extra commentary.

JSON Schema for each object:
{
  "id": "q_1",
  "title": "Short Descriptive Title",
  "description": "Full problem statement",
  "programmingLanguage": "${language.toLowerCase()}",
  "difficulty": "HARD",
  "category": "${category}",
  "starterCode": "valid code string",
  "constraints": ["Constraint 1"],
  "sampleInput": "sample in",
  "sampleOutput": "sample out",
  "options": [
    { "id": "A", "text": "Option A text", "isCorrect": true, "key": "1" },
    { "id": "B", "text": "Option B text", "isCorrect": false, "key": "2" },
    { "id": "C", "text": "Option C text", "isCorrect": false, "key": "3" },
    { "id": "D", "text": "Option D text", "isCorrect": false, "key": "4" }
  ],
  "correctAnswer": "A",
  "explanation": "Step-by-step logic explanation",
  "testCases": [{ "input": "in", "output": "out", "isHidden": false }],
  "hints": ["Hint 1"],
  "expectedComplexity": "O(N^2)"
}`;
};

export default buildHardPrompt;
