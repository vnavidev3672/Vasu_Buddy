from collections import defaultdict
from datetime import datetime, timezone

_emotion_logs = defaultdict(list)


def record_emotion(user_id: str, emotion: str, confidence: float) -> dict:
    entry = {
        "emotion": emotion,
        "confidence": confidence,
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }
    _emotion_logs[user_id].append(entry)
    # Keep last 50 entries per user in memory
    _emotion_logs[user_id] = _emotion_logs[user_id][-50:]
    return entry


def detect_trend(user_id: str) -> dict:
    logs = _emotion_logs.get(user_id, [])
    if not logs:
        return {"trend": "steady", "recent": []}
    recent = logs[-5:]
    return {"trend": recent[-1]["emotion"], "recent": recent}
