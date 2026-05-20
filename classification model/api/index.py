import os
import struct
from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np

app = Flask(__name__)
CORS(app)

# We will read from the exported TensorFlow.js bin file locally
current_dir = os.path.dirname(os.path.realpath(__file__))
parent_dir = os.path.dirname(current_dir)
bin_path = os.path.join(parent_dir, 'model', 'group1-shard1of1.bin')

def relu6(x):
    return np.clip(x, 0, 6)

def softmax(x):
    e_x = np.exp(x - np.max(x, axis=-1, keepdims=True))
    return e_x / e_x.sum(axis=-1, keepdims=True)

try:
    with open(bin_path, 'rb') as f:
        # Load weights in the exact same order they were saved
        float_data = np.frombuffer(f.read(), dtype=np.float32)
        
        offset = 0
        
        # Dense 1: 34 x 128
        W1 = float_data[offset : offset + 34 * 128].reshape(34, 128)
        offset += 34 * 128
        b1 = float_data[offset : offset + 128]
        offset += 128
        
        # Dense 2: 128 x 64
        W2 = float_data[offset : offset + 128 * 64].reshape(128, 64)
        offset += 128 * 64
        b2 = float_data[offset : offset + 64]
        offset += 64
        
        # Dense 3: 64 x 8
        W3 = float_data[offset : offset + 64 * 8].reshape(64, 8)
        offset += 64 * 8
        b3 = float_data[offset : offset + 8]
        
    model_loaded = True
    print("NumPy pure model loaded successfully.")
except Exception as e:
    print(f"Error loading model: {e}")
    model_loaded = False

class_names = ['chair', 'cobra', 'dog', 'no_pose', 'shoulder_stand', 'triangle', 'tree', 'warrior']

@app.route('/', methods=['GET'])
def home():
    return jsonify({"message": "Yoga Pose API Backend is running on Vercel."})

@app.route('/predict', methods=['POST'])
def predict_pose():
    if not model_loaded:
        return jsonify({"error": "Model not loaded on server."}), 500
        
    try:
        data = request.json
        landmarks_embedding = data.get('embedding')
        
        if not landmarks_embedding or len(landmarks_embedding) != 34:
             return jsonify({"error": "Invalid payload. Need embedding array of size 34"}), 400
             
        # Pure NumPy Inference
        X = np.array(landmarks_embedding, dtype=np.float32).reshape(1, 34)
        
        # Layer 1
        X = np.dot(X, W1) + b1
        X = relu6(X)
        
        # Layer 2
        X = np.dot(X, W2) + b2
        X = relu6(X)
        
        # Output Layer
        X = np.dot(X, W3) + b3
        predictions = softmax(X)
        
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
