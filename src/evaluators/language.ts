/**
 * Евристика української мови: шукаємо характерні літери й перевіряємо частку
 * кирилиці. НЕ є повноцінним language detector; короткі відповіді можуть
 * давати хибні результати. Для production потрібен окремий класифікатор.
 */
export function evaluateUkrainianLanguage(answer: string) {
  const letters = answer.match(/[A-Za-zА-Яа-яІіЇїЄєҐґ]/g) ?? [];
  const cyrillic = answer.match(/[А-Яа-яІіЇїЄєҐґ]/g) ?? [];
  const ratio = letters.length ? cyrillic.length / letters.length : 0;
  return { passed: ratio >= 0.7 && /[іїєґ]/i.test(answer), cyrillicRatio: ratio };
}
