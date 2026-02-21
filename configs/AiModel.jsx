import { GoogleGenerativeAI } from "@google/generative-ai";

export const MODEL = "gemini-1.5-flash";

const genAI = new GoogleGenerativeAI(
  process.env.NEXT_PUBLIC_GEMINI_API_KEY
);

// shared config
const generationConfig = {
  temperature: 1,
  topP: 0.95,
  topK: 64,
  maxOutputTokens: 8192,
};

export async function generateContent(prompt) {
  const model = genAI.getGenerativeModel({ model: MODEL });

  const result = await model.generateContent({
    contents: prompt,
    generationConfig,
  });

  return result.response.text();
}

// ---------------- COURSE LAYOUT ----------------
export async function generateCourseLayout() {
  const prompt = `
Generate a course tutorial in JSON format:
Category: programming
Topic: python
Level: basic
Duration: 1 hour
Chapters: 5
Each chapter must include:
- chapter_name
- description
- duration
`;

  return await generateContent(prompt);
}

// ---------------- COURSE CHAPTERS ----------------
export async function generateCourseChapters() {
  const prompt = `
Explain in detail:
Topic: Python Basics
Chapter: Introduction to Python

Return JSON array with:
- title
- explanation
- code_examples
`;

  return await generateContent(prompt);
}