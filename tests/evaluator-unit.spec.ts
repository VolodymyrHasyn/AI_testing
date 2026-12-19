import { test, expect } from '@playwright/test';
import { evaluateJsonFormat, evaluateLength } from '../src/evaluators/format';
import { evaluateUkrainianLanguage } from '../src/evaluators/language';

// UNIT / RULES: локальні тести не викликають Groq, тому швидкі й відтворювані.
test.describe('Deterministic evaluator unit tests', () => {
  test('JSON format accepts required keys', () => {
    // Перевіряємо валідний JSON і наявність обов'язкового ключа.
    expect(evaluateJsonFormat('{"answer":"так"}', ['answer']).passed).toBe(true);
  });
  test('JSON format rejects invalid JSON and missing keys', () => {
    // Негативні кейси: синтаксична помилка та відсутній ключ.
    expect(evaluateJsonFormat('not json', ['answer']).passed).toBe(false);
    expect(evaluateJsonFormat('{}', ['answer']).errors).toContain('Missing key: answer');
  });
  test('length respects inclusive boundaries', () => {
    // Перевірка меж min/max включно, без Judge.
    expect(evaluateLength('12345', 5, 5).passed).toBe(true);
    expect(evaluateLength('1234', 5, 10).passed).toBe(false);
  });
  test('Ukrainian language heuristic recognizes typical Ukrainian answer', () => {
    // Лише евристика; не гарантує коректну мову в кожному випадку.
    expect(evaluateUkrainianLanguage('Гарантія діє дванадцять місяців.').passed).toBe(true);
    expect(evaluateUkrainianLanguage('The warranty lasts twelve months.').passed).toBe(false);
  });
});
