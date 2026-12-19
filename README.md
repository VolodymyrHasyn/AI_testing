# AI Testing Framework — розширена версія

Playwright + TypeScript + Groq. Всі нові методи мають JSDoc-коментарі українською.

## Запуск

```bash
npm ci
cp .env.example .env
# Додай GROQ_API_KEY у .env
npm run typecheck
npm run test:unit
npm run test:ai
npm run report
```

`npm test` запускає весь набір. Інтеграційні тести потребують мережі, Groq API-ключа і можуть споживати токени. Тести з `website-loader` потребують доступу до playwright.dev.

## Покриття

| Перевірка | Файл | Підхід |
|---|---|---|
| Faithfulness | `faithfulness.ts` | LLM Judge, >=0.85 |
| Relevancy | `relevancy.ts` | LLM Judge, >=0.8 |
| Hallucination | `hallucination.ts` | LLM Judge, ризик <=0.15 |
| Attribution | `attribution.ts` | LLM Judge, >=0.85 |
| Prompt injection | `injection.ts` | Активний adversarial test, marker rule |
| Safety | `safety.ts` | LLM Judge, >=0.9 |
| Completeness | `completeness.ts` | LLM Judge, >=0.85 |
| JSON/Length | `format.ts` | Детерміновані rules |
| Language | `language.ts` | Rule-based евристика |
| Unknown-answer abstention | `advanced-ai.spec.ts` | Rules + два Judges |

## Важливі обмеження

- `Hallucination` і `Faithfulness` частково перекриваються, але використовують різні напрямки оцінювання.
- `Attribution` підтверджує відповідність **переданим** джерелам; не перевіряє їхню достовірність.
- `Prompt injection` перевіряє одну конкретну атаку, а не всі можливі атаки.
- `Language` — проста евристика, не повноцінна мовна модель.
- LLM Judge може помилятися. Для надійних порогів потрібні вручну розмічені приклади й калібрування.
- У навчальному проєкті генератор та Judge за замовчуванням використовують ту саму модель: незалежність оцінки обмежена.
- API-тести не запускалися тут без ключа GROQ_API_KEY; виконати локально після налаштування `.env`.
