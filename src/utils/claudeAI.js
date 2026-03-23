/* eslint-disable */
const GROQ_API_KEY = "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";
const API_URL = "https://api.groq.com/openai/v1/chat/completions";

const wait = (ms) => new Promise(res => setTimeout(res, ms));

export const generateQuestions = async (role, experience) => {
  await wait(1000);
  const prompt = `You are an expert interviewer for a solar energy company in India.
Generate exactly 20 interview questions for a candidate applying for the role of "${role}" with ${experience} years of experience.
Return ONLY a valid JSON array, no extra text:
[{ "id": 1, "question": "...", "answer": "...", "marks": 5 }]`;

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GROQ_API_KEY}`
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7
    })
  });
  const data = await response.json();
  const text = data.choices[0].message.content;
  const clean = text.replace(/```json|```/g, '').trim();
  return JSON.parse(clean);
};

export const scoreAnswer = async (question, correctAnswer, userAnswer) => {
  await wait(500);
  const prompt = `You are an interviewer scoring an answer.
Question: "${question}"
Correct Answer: "${correctAnswer}"
Candidate Answer: "${userAnswer}"
Return ONLY valid JSON, no extra text:
{ "score": 4, "feedback": "..." }`;

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GROQ_API_KEY}`
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7
    })
  });
  const data = await response.json();
  const text = data.choices[0].message.content;
  const clean = text.replace(/```json|```/g, '').trim();
  return JSON.parse(clean);
};