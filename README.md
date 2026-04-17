# 🏥 Cervical Cancer Prediction — ML + Flask Web App

A full-stack machine learning application that predicts cervical cancer risk using XGBoost, with a Flask web interface for real-time predictions.

## Tech Stack
- Python (Pandas, NumPy, Seaborn, Matplotlib)
- XGBoost Classifier
- Scikit-learn (StandardScaler, train_test_split)
- Flask (Web Application)
- HTML/CSS (Frontend)

## Project Structure
- cervical_cancer_prediction.ipynb — EDA & model training notebook
- train_model.py — Model training script
- app.py — Flask web application
- model.pkl — Trained XGBoost model
- scaler.pkl — Fitted StandardScaler
- features.pkl — Feature names
- frontend/ — HTML/CSS templates

## Methodology
1. Data cleaning — replaced missing values marked as '?'
2. Mean imputation for remaining nulls
3. Correlation heatmap analysis
4. StandardScaler normalization
5. 80/10/10 Train/Validation/Test split
6. XGBoost Classifier (lr=0.1, max_depth=50, n_estimators=100)
7. Flask API for real-time predictions

## Dataset
- Source: UCI Machine Learning Repository
- Features: 35 risk factors
- Target: Biopsy result (0=negative, 1=positive)

## How to Run
`ash
pip install flask xgboost scikit-learn pandas numpy
python app.py
`
Then open http://localhost:5000

## Files
- cervical_cancer_prediction.ipynb — Main notebook
- app.py — Flask web app
- train_model.py — Training script
