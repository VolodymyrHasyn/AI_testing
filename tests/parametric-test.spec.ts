
import { test, expect } from '@playwright/test';
import { askAI } from '../src/ai-client';
import questions from '../dataset/questions.json';

for (const item of questions) {
    test(`AI: ${item.question}`, async () => {
      const answer = await askAI(item.question);
  
      console.log(`Question: ${item.question}`);
      console.log(`Answer: ${answer}`);
  
      const expectedRegex = new RegExp(
        item.expectedPattern,
        'i'
      );
  
      expect(answer).toMatch(expectedRegex);
    });
  }
