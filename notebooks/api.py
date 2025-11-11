from flask import Flask, request, jsonify
from flask_cors import CORS
from flasgger import Swagger
import pickle
import pandas as pd

app = Flask(__name__)
CORS(app)
swagger = Swagger(app)

MODEL_PATH = "../models/RandomForest.pkl"
model = pickle.load(open(MODEL_PATH, "rb"))
df = pd.read_csv("../Data-processed/crop_recommendation.csv")

feature_columns = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]
crop_means = df.groupby("label")[feature_columns].mean()

# Fertilizer types & conversion factors (kg per unit nutrient per acre)
FERTILIZER_MAPPING = {
    "N": ("Urea", 2.5),
    "P": ("Single Super Phosphate (SSP)", 4.0),
    "K": ("Muriate of Potash (MoP)", 3.0),
}

def get_alternate_crop(primary_crop):
    related_crops = df[df['label'] != primary_crop]['label'].unique()
    return related_crops[0] if len(related_crops) > 0 else None

def get_adjustment_instructions(user_input, crop_name, threshold=0.1):
    instructions = []
    nutrient_changes = {}
    crop_vals = crop_means.loc[crop_name]
    nutrient_features = ["N", "P", "K"]
    for nutrient in nutrient_features:
        user_val = user_input.get(nutrient)
        ideal_val = crop_vals[nutrient]
        if user_val is not None:
            diff = ideal_val - user_val
            if abs(diff) > threshold:
                action = "Increase" if diff > 0 else "Decrease"
                instructions.append(f"{action} {nutrient} by {abs(diff):.2f} units.")
                nutrient_changes[nutrient] = diff
    return instructions, nutrient_changes

def suggest_fertilizer_amounts(nutrient_changes):
    fertilizer_suggestion = {}
    for nutrient, change in nutrient_changes.items():
        fertilizer, factor = FERTILIZER_MAPPING.get(nutrient, (None, None))
        if fertilizer and change != 0:
            amount = abs(change) * factor
            action = "Apply" if change > 0 else "Reduce application of"
            fertilizer_suggestion[nutrient] = f"{action} {amount:.2f} kg of {fertilizer} per acre"
    return fertilizer_suggestion

@app.route("/api/crop-recommendation", methods=["POST"])
def crop_recommendation():
    try:
        data = request.get_json(force=True)
        features = pd.DataFrame([[
            data["N"], data["P"], data["K"],
            data["temperature"], data["humidity"],
            data["ph"], data["rainfall"]
        ]], columns=feature_columns)

        pred = model.predict(features)[0]
        response = {"crop": pred}

        if data.get("need_alternate", False):
            alt_crop = get_alternate_crop(pred)
            if alt_crop:
                instructions, nutrient_changes = get_adjustment_instructions(data, alt_crop)
                fertilizer_instructions = suggest_fertilizer_amounts(nutrient_changes)

                response.update({
                    "alternate_crop": alt_crop,
                    "instructions": instructions,
                    "nutrient_changes": nutrient_changes,
                    "fertilizer_instructions": fertilizer_instructions
                })
            else:
                response.update({
                    "alternate_crop": None,
                    "instructions": [],
                    "nutrient_changes": {},
                    "fertilizer_instructions": {}
                })

        return jsonify(response)

    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route("/crop-recommendation", methods=["POST"])
def crop_recommendation_alias():
    return crop_recommendation()

if __name__ == "__main__":
    app.run(port=5000)
