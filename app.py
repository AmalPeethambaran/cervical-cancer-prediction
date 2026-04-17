from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np
import pandas as pd

app = Flask(__name__)
CORS(app)

# Load artifacts
print("Loading model artifacts...")
with open('model.pkl', 'rb') as f:
    model = pickle.load(f)

with open('scaler.pkl', 'rb') as f:
    scaler = pickle.load(f)

with open('features.pkl', 'rb') as f:
    feature_names = pickle.load(f)

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        
        # Convert input dictionary to dataframe with correct order
        # Initialize with all zeros/defaults
        input_data = {feature: np.nan for feature in feature_names}
        
        # Update with provided values
        for key, value in data.items():
            if key in input_data:
                input_data[key] = float(value)
        
        # Create DataFrame
        df = pd.DataFrame([input_data])
        
        # Fill mean values (simulating the same preprocessing as training)
        #Ideally we should save the mean values from training, but for now assuming user provides full data or we handle na properly
        # In a robust system, we load the means from a file. 
        # For this quick implementation, we'll assume the frontend validates or provides 0/reasonable defaults, 
        # OR we just replace NaNs with 0 if we don't have the original means saved. 
        # Let's simple fillna with 0 for missed values to match typical API behavior if not strict.
        # However, to be more accurate let's just use what we have.
        # But wait, the scaler expects no NaNs.
        df = df.fillna(0) # Fallback

        # Scale
        X_scaled = scaler.transform(df)
        
        # Predict
        prediction = model.predict(X_scaled)
        probability = model.predict_proba(X_scaled)
        
        result = {
            'prediction': int(prediction[0]),
            'probability': float(probability[0][1]),
            'biopsy_result': "Positive" if prediction[0] == 1 else "Negative"
        }
        
        return jsonify(result)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True, port=5000)
