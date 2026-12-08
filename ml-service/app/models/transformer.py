from .baseline import BaselineModel


class TransformerModel:
    def __init__(self):
        self.name = "TransformerModel"
        self._fallback = BaselineModel()
        self._classifier = None
        # Lazy/optional HuggingFace pipeline can be enabled when transformers is installed

    def detect_emotion(self, text: str) -> tuple[str, float]:
        return self._fallback.detect_emotion(text)

    def predict(self, text: str) -> str:
        emotion, _ = self.detect_emotion(text)
        return f"[Transformer:{emotion}] {text}"
