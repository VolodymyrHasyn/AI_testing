
import * as cheerio from 'cheerio';

export async function loadWebsite(url: string): Promise<string> {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`Failed to load website: ${response.status}`);
  }

  const html = await response.text();
  const $ = cheerio.load(html);

  $('script, style, nav, footer, header').remove();

  const text = $('main').text() || $('article').text() || $('body').text();

  return text.replace(/\s+/g, ' ').trim().slice(0, 12000);
}
