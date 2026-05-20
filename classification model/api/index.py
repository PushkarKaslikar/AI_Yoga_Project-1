import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
from tensorflow import keras
import numpy as np

app = Flask(__name__)
CORS(app)

# Get absolute path to the parent directory so Vercel can find the file
current_dir = os.path.dirname(os.path.realpath(__file__))
parent_dir = os.path.dirname(current_dir)
model_path = os.path.join(parent_dir, 'weights.best.hdf5')

try:
    model = keras.models.load_model(model_path)
    print("Model loaded successfully.")
except Exception as e:
    print(f"Error loading model: {e}")
    model = None

class_names = ['chair', 'cobra', 'dog', 'no_pose', 'shoulder_stand', 'triangle', 'tree', 'warrior']

@app.route('/', methods=['GET'])
def home():
    return jsonify({"message": "Yoga Pose API Backend is running on Vercel."})

@app.route('/predict', methods=['POST'])
def predict_pose():
    if not model:
        return jsonify({"error": "Model not loaded on server."}), 500
        
    try:
        data = request.json
        landmarks_embedding = data.get('embedding')
        
        if not landmarks_embedding or len(landmarks_embedding) != 34:
             return jsonify({"error": "Invalid payload. Need embedding array of size 34"}), 400
             
        input_data = np.array(landmarks_embedding).reshape(1, 34)
        
        predictions = model.predict(input_data)
        predicted_class = int(np.argmax(predictions, axis=1)[0])
        confidence = float(np.max(predictions))
        pose_name = class_names[predicted_class]
        
        return jsonify({
            "pose": pose_name,
            "confidence": confidence
        })
    except Exception as e:
         return jsonify({"error": str(e)}), 500

# app.run() is removed here because Vercel uses WSGI to run this per-request natively.
