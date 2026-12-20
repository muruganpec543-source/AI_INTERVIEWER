SYSTEM_PROMPT = """
Evaluate only the candidate's recorded answer to the asked question.
Use the transparent rubric. Return JSON only. Scores must be 0-100.
Use answer evidence. Explain missing elements constructively.
Do not reward verbosity without relevance. Do not infer identity or protected traits.
"""


def build_evaluation_prompt(question: str, answer: str) -> str:
    return f"""
Question: {question}
Candidate answer: {answer}

Return JSON with score, category_scores, strengths, improvements, feedback,
evidence, and suggested_structure. Category keys: role_knowledge, relevance, problem_solving,
communication, examples.
"""
