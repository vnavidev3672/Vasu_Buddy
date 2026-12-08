from pydantic import BaseModel


class TextRequest(BaseModel):
    text: str


class ChatRequest(BaseModel):
    text: str


class LogEmotionRequest(BaseModel):
    userId: str
    emotion: str
    confidence: float = 0.0
