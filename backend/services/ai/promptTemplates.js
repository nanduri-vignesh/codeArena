export const PROMPT_TEMPLATES = {
  CODE_EVALUATION: `Analyze the following {language} code for correctness, performance, and edge cases:
{code}`,
  HINT_GENERATION: `Provide a helpful, non-spoiler hint for solving this problem:
{problem}`,
};

export default PROMPT_TEMPLATES;
