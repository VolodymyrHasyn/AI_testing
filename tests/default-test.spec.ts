
import { test, expect } from '@playwright/test';
import { askAI, askAIFromWebsite, askAIWithContext } from '../src/ai-client';
import { evaluateFaithfulness } from '../src/evaluators/faithfulness';
import { evaluateRelevancy } from '../src/evaluators/relevancy';

test('AI knows the return policy', async () => {
  const answer = await askAI(
    'Скільки днів у мене є для повернення товару?'
  );

  expect(answer).toContain('14');
});

test('AI answers based on Playwright documentation', async () => {
    const answer = await askAIFromWebsite(
      'Що таке auto-waiting?',
      'https://playwright.dev/docs/actionability'
    );
  
    expect(answer.length).toBeGreaterThan(50);
    expect(answer).not.toContain('Інформацію не знайдено');
  });

  test('AI response is faithful to source', async () => {
    const question = 'Скільки триває доставка?';
  
    const sourceText = `
      Доставка займає 1–3 робочі дні.
      Безкоштовна доставка доступна для замовлень від 2000 грн.
    `;
  
    // 1. Отримуємо відповідь від Groq AI
    const answer = await askAIWithContext(question, sourceText);
  
    // 2. Оцінюємо відповідність відповіді джерелу
    const result = await evaluateFaithfulness(answer, sourceText);
  
    // 3. Виводимо результати
    console.log('AI Answer:', answer);
    console.log('Faithfulness Score:', result.score);
    console.log('Reason:', result.reason);
    console.log('Evidence:', result.evidence);
  
    // 4. Перевіряємо якість
    expect(result.score).toBeGreaterThanOrEqual(0.85);
  });

  test('AI answers the actual question', async () => {
    const question = 'Скільки триває гарантія?';
  
    const sourceText = `
      Гарантія на всі товари становить 12 місяців.
    `;
  
    const answer = await askAIWithContext(question, sourceText);
  
    const result = await evaluateRelevancy(question, answer);
  
    expect(result.passed, result.reason).toBe(true);
  });
  

