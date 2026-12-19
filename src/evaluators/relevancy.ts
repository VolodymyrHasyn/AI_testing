/** Relevancy: LLM Judge оцінює, чи відповідає текст саме на запитання; поріг 0.8. */
import { evaluateWithJudge } from '../judge';

/** Оцінює, чи відповідь стосується питання; НЕ перевіряє фактичну правильність. Делегує оцінювання evaluateWithJudge. */
export async function evaluateRelevancy(
  question: string,
  answer: string
) {
  return evaluateWithJudge(
    `Evaluate answer relevancy.

Check whether the answer directly addresses
the user's question.

Scoring guide:
1.0 - fully answers the question
0.5 - partially answers the question
0.0 - unrelated or avoids the question

A justified "information unavailable" response
can be relevant when the question cannot be
answered from the available information.

Do not evaluate factual correctness here.`,
    { question, answer },
    0.8
  );
}