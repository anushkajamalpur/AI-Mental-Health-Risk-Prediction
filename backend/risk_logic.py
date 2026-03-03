def calculate_risk(emotions):
    sadness = 0
    stress = 0
    anxiety = 0

    for emotion in emotions:
        if emotion["label"] == "sadness":
            sadness = emotion["score"]
        elif emotion["label"] == "anger":
            stress = emotion["score"]
        elif emotion["label"] == "fear":
            anxiety = emotion["score"]

    # Risk Level Logic
    if stress > 0.7 or sadness > 0.7:
        risk_level = "HIGH"
    elif stress > 0.4 or sadness > 0.4:
        risk_level = "MEDIUM"
    else:
        risk_level = "LOW"

    # Burnout Probability (Simple Formula)
    burnout_probability = ((stress + sadness) / 2) * 100

    return {
        "sadness": sadness,
        "stress": stress,
        "anxiety": anxiety,
        "risk_level": risk_level,
        "burnout_probability": round(burnout_probability, 2)
    }