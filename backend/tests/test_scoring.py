from app.services.report_service import CATEGORY_WEIGHTS, ReportService


def test_category_weight_normalisation() -> None:
    report_service = object.__new__(ReportService)
    category_scores = {
        "role_knowledge": 80,
        "relevance": 70,
        "problem_solving": 90,
    }
    score = report_service._weighted_score(category_scores)
    expected = round(
        sum(category_scores[key] * CATEGORY_WEIGHTS[key] for key in category_scores)
        / sum(CATEGORY_WEIGHTS[key] for key in category_scores),
        2,
    )
    assert score == expected
