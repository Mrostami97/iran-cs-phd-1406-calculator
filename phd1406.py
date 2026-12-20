"""Official 1406 Iranian PhD Computer Engineering (2354), IT (2358) & CS (2247) Score Calculator.

Live interactive hub & 177 past PhD PDFs: https://kunkurcomputer.ir/phd
"""

PHD_1406_EXAM_DATE = "2027-02-05"  # Friday 16 Bahman 1405

PHD_1406_SETS = {
    "2354": (1, 5, 5),      # Computer Engineering (GMAT removed)
    "2358": (1, 5, 5),      # Information Technology (GMAT removed)
    "2247-cs": (1, 2, 3),   # Computer Science
    "2247-bio": (1, 0, 4),  # Bioinformatics
}


def weighted_written_1406(set_key: str, english: float = 0.0, math: float = 0.0, specialized: float = 0.0) -> float:
    w_e, w_m, w_s = PHD_1406_SETS[set_key]
    return round((english * w_e + math * w_m + specialized * w_s) / (w_e + w_m + w_s), 2)


def stage2_final_score(written_100: float, cv_gpa_20: float, interview_30: float, research_track: bool = False) -> float:
    stage2_50 = min(50.0, cv_gpa_20 + interview_30)
    if research_track:
        return round(written_100 * 0.3 + (stage2_50 / 50.0) * 70.0, 2)
    return round(written_100 * 0.5 + stage2_50, 2)
