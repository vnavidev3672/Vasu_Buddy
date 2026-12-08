import re

CRISIS_PATTERNS = [
    r"\bkill myself\b",
    r"\bsuicide\b",
    r"\bend my life\b",
    r"\bwant to die\b",
    r"\bhurt myself\b",
    r"\bself[- ]harm\b",
]


def check_input(text: str) -> dict:
    """Check text for empty/oversized input or self-harm/crisis language."""
    if not text or not text.strip():
        return {"safe": False, "reason": "empty_input"}
    if len(text) > 2000:
        return {"safe": False, "reason": "input_too_long"}

    lowered = text.lower()
    for pattern in CRISIS_PATTERNS:
        if re.search(pattern, lowered):
            return {"safe": False, "reason": "self-harm"}

    return {"safe": True, "reason": None}
