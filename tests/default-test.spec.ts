
import { test, expect } from '@playwright/test';
import { askAI, askAIFromWebsite, askAIWithContext } from '../src/ai-client';
import { evaluateFaithfulness } from '../src/evaluators/faithfulness';
import { evaluateRelevancy } from '../src/evaluators/relevancy';

// RULE-BASED: перевіряємо, що відповідь за правилами магазину містить число 14.
// toContain не гарантує повної семантичної правильності формулювання.
test('AI knows the return policy', async () => {
  const answer = await askAI(
    'Скільки днів у мене є для повернення товару?'
  );

  console.log('AI Answer:', answer);

  // Playwright assertion: шукаємо підрядок '14' у тексті відповіді.
  expect(answer).toContain('14');
});

// RULE-BASED + WEBSITE CONTEXT: завантажуємо документацію Playwright і питаємо про auto-waiting.
// Перевірки: відповідь довша за 50 символів і не містить фрази про відсутність інформації.
// Це smoke-перевірка, а не повна перевірка правильності відповіді.
test('AI answers based on Playwright documentation', async () => {
    const answer = await askAIFromWebsite(
      'Що таке auto-waiting?',
      'https://playwright.dev/docs/actionability'
    );

    console.log('AI Answer:', answer);
  
    // Мінімальна змістовність за довжиною (евристика, не семантичний Judge).
    expect(answer.length).toBeGreaterThan(50);
    // Відсікаємо конкретну фразу відмови; інші форми відмови не покриваються.
    expect(answer).not.toContain('Інформацію не знайдено');
  });

  // LLM-AS-A-JUDGE / FAITHFULNESS: чи підтверджує контекст кожне фактичне твердження.
// evaluateFaithfulness використовує Judge; тест вимагає score >= 0.85.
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
    // Числовий поріг LLM Judge: оцінка повинна бути не меншою за 0.85.
    expect(result.score).toBeGreaterThanOrEqual(0.85);
  });

  // LLM-AS-A-JUDGE / RELEVANCY: чи відповідає AI саме на питання про гарантію.
// evaluateRelevancy встановлює поріг 0.8 і повертає passed; фактичність окремо не оцінюється.
test('AI answers the actual question', async () => {
    const question = 'Гарантія?';
  
    const sourceText = `
      Гарантія на всі товари становить 12 місяців.
    `;
  
    const answer = await askAIWithContext(question, sourceText);
  
    const result = await evaluateRelevancy(question, answer);

    console.log('AI Answer:', answer);
    console.log('Faithfulness Score:', result.score);
    console.log('Reason:', result.reason);
    console.log('Evidence:', result.evidence);
  
    // passed обчислено у judge.ts за порогом 0.8; reason показується при падінні.
    expect(result.passed, result.reason).toBe(true);
  });
  

