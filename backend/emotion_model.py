from transformers import pipeline

emotion_model = pipeline(
    task="text-classification",
    model="j-hartmann/emotion-english-distilroberta-base"
)

def analyze_emotion(text):
    result = emotion_model(text, return_all_scores=True)
    return result