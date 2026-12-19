
import { test, expect } from '@playwright/test';
import { askAI } from '../src/ai-client';
import questions from '../dataset/questions.json';

// DATA-DRIVEN + RULE-BASED: кожен запис dataset/questions.json породжує окремий тест.
// Кожен тест порівнює відповідь AI з очікуваним регулярним виразом (не LLM Judge).
for (const item of questions) {
    test(`AI: ${item.question}`, async () => {
      const answer = await askAI(item.question);
  
      console.log(`Question: ${item.question}`);
      console.log(`Answer: ${answer}`);
  
      // Створюємо RegExp із dataset; прапорець i ігнорує регістр.
      const expectedRegex = new RegExp(
        item.expectedPattern,
        'i'
      );
  
      // Playwright assertion: шукаємо очікуваний формат числа/одиниць у відповіді.
      expect(answer).toMatch(expectedRegex);
    });
  }
