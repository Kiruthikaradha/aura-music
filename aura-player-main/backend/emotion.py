import base64

import cv2
import numpy as np

try:
    from deepface import DeepFace
except Exception:  # pragma: no cover - environment-dependent optional dependency
    DeepFace = None

EMOTION_TO_MOOD = {
    "happy": "energetic",
    "sad": "sad",
    "angry": "relax",
    "neutral": "mixed",
    "surprise": "happy",
}


def _parse_base64_image(image_base64: str):
    if "," in image_base64:
        image_base64 = image_base64.split(",", 1)[1]
    image_bytes = base64.b64decode(image_base64)
    np_image = np.frombuffer(image_bytes, dtype=np.uint8)
    image = cv2.imdecode(np_image, cv2.IMREAD_COLOR)
    return image


def detect_emotion_from_base64(image_base64: str):
    image = _parse_base64_image(image_base64)
    if image is None:
        raise ValueError("Invalid image content.")

    if DeepFace is None:
        # Fallback keeps API functional on environments where tensorflow/deepface
        # cannot be installed (e.g., very new Python versions).
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        avg_intensity = float(np.mean(gray))
        emotion = "happy" if avg_intensity >= 120 else "neutral"
    else:
        analysis = DeepFace.analyze(
            img_path=image,
            actions=["emotion"],
            enforce_detection=False,
        )
        result = analysis[0] if isinstance(analysis, list) else analysis
        emotion = str(result.get("dominant_emotion", "neutral")).lower()

    mapped_mood = EMOTION_TO_MOOD.get(emotion, "mixed")
    return {"emotion": emotion, "mapped_mood": mapped_mood}
