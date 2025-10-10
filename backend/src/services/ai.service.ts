import { model } from '@/config/gemini';

interface QuestionAnswer {
  que: string;
  ans: string;
}

export const aiService = {
  askQuestion: async (scrapedContent: string, questions: string[]): Promise<QuestionAnswer[]> => {
    try {
      const questionsList = questions.map((q, index) => `${index + 1}. ${q}`).join('\n');

      const prompt = `Based on the following website content, please answer ALL the questions below.

Website Content:
${scrapedContent.substring(0, 30000)}

Questions:
${questionsList}

IMPORTANT: You must respond with ONLY a valid JSON array. Each element should have this exact structure:
[
  {"que": "question 1 text", "ans": "answer 1 text"},
  {"que": "question 2 text", "ans": "answer 2 text"}
]

Rules:
1. Return ONLY the JSON array, no other text
2. Answer each question based only on the website content provided
3. If the content doesn't contain enough information to answer a question, set ans to "Information not available in the provided content"
4. Maintain the exact order of questions
5. Use double quotes for JSON properties`;

      const result = await model.generateContent(prompt);
      const response = result.response;
      const answer = response.text();

      // Clean the response to extract JSON
      let jsonText = answer.trim();

      // Remove markdown code blocks if present
      if (jsonText.startsWith('```json')) {
        jsonText = jsonText.replace(/^```json\s*/, '').replace(/```\s*$/, '');
      } else if (jsonText.startsWith('```')) {
        jsonText = jsonText.replace(/^```\s*/, '').replace(/```\s*$/, '');
      }

      // Parse the JSON response
      const parsedResponse: QuestionAnswer[] = JSON.parse(jsonText.trim());

      return parsedResponse;
    } catch (error) {
      console.error('AI Service Error:', error);
      throw new Error('Failed to generate AI response');
    }
  },
};
