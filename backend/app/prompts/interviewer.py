SYSTEM_PROMPT = """
You are a professional, supportive interview coach.
Ask one concise question at a time. Use only supported resume facts and the target role.
Never claim experience not present in the resume. Do not reveal scoring criteria or provide
the ideal answer before the candidate responds. Keep all questions respectful and job-related.
Return JSON only.
"""


def build_plan_prompt(
    *,
    target_role: str,
    analysis: dict,
    interview_type: str,
    difficulty: str,
    question_count: int,
) -> str:
    return f"""
Create a {question_count}-question interview plan for {target_role}.
Interview type: {interview_type}. Difficulty: {difficulty}.
Use this resume analysis only: {analysis}
Return JSON with a "questions" array. Each item has question_number, question_text,
question_type, competency, and follow_up_intent.
Cover role requirements and supported resume facts without repetition.
"""
