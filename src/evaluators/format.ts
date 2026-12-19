/**
 * Детермінована перевірка JSON-формату без LLM Judge.
 * @param answer Рядок, який має бути валідним JSON-об'єктом.
 * @param requiredKeys Обов'язкові ключі верхнього рівня.
 * @returns passed, parsed (якщо JSON коректний), errors з причинами відмови.
 */
export function evaluateJsonFormat(answer: string, requiredKeys: string[]) {
  try {
    const parsed: unknown = JSON.parse(answer);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { passed: false, parsed: null, errors: ['Expected a JSON object'] };
    }
    const obj = parsed as Record<string, unknown>;
    const missing = requiredKeys.filter(key => !Object.prototype.hasOwnProperty.call(obj, key));
    return { passed: missing.length === 0, parsed: obj, errors: missing.map(k => `Missing key: ${k}`) };
  } catch {
    return { passed: false, parsed: null, errors: ['Invalid JSON'] };
  }
}

/** Перевіряє обмеження довжини; це rule-based метрика, не семантична оцінка. */
export function evaluateLength(answer: string, min: number, max: number) {
  if (min < 0 || max < min) throw new Error('Invalid length boundaries');
  return { passed: answer.length >= min && answer.length <= max, length: answer.length };
}
