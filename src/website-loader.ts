/**
 * Завантажує HTML вебсторінки, прибирає службові елементи та виділяє текст.
 * Обмеження: статичний HTML; динамічний JS-контент може бути відсутнім.
 */

import * as cheerio from 'cheerio';

/**
 * @param url Адреса HTML-сторінки.
 * @returns Очищений текст (до 12 000 символів).
 * @throws Помилка HTTP/мережі або таймаут 10 секунд.
 */
export async function loadWebsite(url: string): Promise<string> {
  // fetch з обмеженням часу, щоб тест не зависав нескінченно.
  const response = await fetch(url, {
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`Failed to load website: ${response.status}`);
  }

  const html = await response.text();
  const $ = cheerio.load(html);

  // Прибираємо скрипти, стилі та навігацію, щоб зменшити шум у контексті.
  $('script, style, nav, footer, header').remove();

  // Пріоритет: main -> article -> body; це не браузерний рендеринг JS.
  const text = $('main').text() || $('article').text() || $('body').text();

  return text.replace(/\s+/g, ' ').trim().slice(0, 12000);
}
