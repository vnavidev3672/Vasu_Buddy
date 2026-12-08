EMOTION_KEYWORDS = {
    "joy": ["happy", "great", "awesome", "excited", "glad", "wonderful", "love", "good", "amazing", "yay", "smile"],
    "sadness": ["sad", "down", "depressed", "unhappy", "cry", "lonely", "miss", "tired", "upset", "hurt", "bad"],
    "anger": ["angry", "mad", "furious", "annoyed", "hate", "frustrated", "irritated", "ugh"],
    "fear": ["scared", "afraid", "anxious", "nervous", "worried", "panic", "stress", "stressed"],
    "surprise": ["wow", "whoa", "shocked", "surprised", "unexpected", "omg"],
}


class BaselineModel:
    def __init__(self):
        self.name = "BaselineModel"

    def detect_emotion(self, text: str) -> tuple[str, float]:
        lowered = text.lower()
        scores = {}
        for emotion, keywords in EMOTION_KEYWORDS.items():
            hits = sum(1 for kw in keywords if kw in lowered)
            if hits > 0:
                scores[emotion] = hits

        if not scores:
            return "neutral", 0.72

        best_emotion = max(scores, key=scores.get)
        confidence = min(0.95, 0.70 + 0.08 * scores[best_emotion])
        return best_emotion, round(confidence, 2)

    def predict(self, text: str) -> str:
        emotion, _ = self.detect_emotion(text)
        return f"[Baseline:{emotion}] {text}"
