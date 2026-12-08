from fastapi import FastAPI
from .schemas.request import ChatRequest, TextRequest, LogEmotionRequest
from .models.transformer import TransformerModel
from .models.baseline import BaselineModel
from .utils.safety import check_input
from .utils.trend import record_emotion, detect_trend

app = FastAPI(title="Vasu's Buddy ML Service")

_transformer = None
_baseline = None


def get_transformer() -> TransformerModel:
    global _transformer
    if _transformer is None:
        _transformer = TransformerModel()
    return _transformer


def get_baseline() -> BaselineModel:
    global _baseline
    if _baseline is None:
        _baseline = BaselineModel()
    return _baseline


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.post("/safety_check")
async def safety_check(request: TextRequest):
    return check_input(request.text)


@app.post("/detect_emotion")
async def detect_emotion(request: TextRequest):
    try:
        emotion, confidence = get_transformer().detect_emotion(request.text)
    except Exception:
        emotion, confidence = get_baseline().detect_emotion(request.text)
    return {"emotion": emotion, "confidence": confidence}


@app.post("/log_emotion")
async def log_emotion(request: LogEmotionRequest):
    entry = record_emotion(request.userId, request.emotion, request.confidence)
    trend = detect_trend(request.userId)
    return {"logged": True, "entry": entry, "trend": trend}


@app.post("/predict")
async def predict(request: ChatRequest):
    try:
        reply = get_transformer().predict(request.text)
        return {"reply": reply}
    except Exception:
        reply = get_baseline().predict(request.text)
        return {"reply": reply, "fallback": True}
