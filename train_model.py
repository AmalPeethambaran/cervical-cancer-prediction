import pandas as pd
import numpy as np
import xgboost as xgb
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
import pickle

# Load data
print("Loading data...")
cancer_df = pd.read_csv('cervical_cancer.csv')

# Preprocessing
print("Preprocessing data...")
cancer_df = cancer_df.replace('?', np.nan)
cancer_df = cancer_df.drop(['STDs: Time since first diagnosis', 'STDs: Time since last diagnosis'], axis=1)
cancer_df = cancer_df.apply(pd.to_numeric)
cancer_df = cancer_df.fillna(cancer_df.mean())

# Prepare Input and Target
target_df = cancer_df['Biopsy']
input_df = cancer_df.drop(['Biopsy'], axis=1)
feature_names = input_df.columns.tolist()

X = np.array(input_df).astype('float32')
y = np.array(target_df).astype('float32')

# Scaling
print("Scaling data...")
scaler = StandardScaler()
X = scaler.fit_transform(X)

# Train Test Split (Optional for final model, but good for verification)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train Model
print("Training model...")
model = xgb.XGBClassifier(learning_rate=0.1, max_depth=50, n_estimators=100)
model.fit(X_train, y_train)

# Evaluate
score = model.score(X_test, y_test)
print(f"Model Accuracy on Test Set: {score}")

# Save artifacts
print("Saving model and scaler...")
with open('model.pkl', 'wb') as f:
    pickle.dump(model, f)

with open('scaler.pkl', 'wb') as f:
    pickle.dump(scaler, f)

with open('features.pkl', 'wb') as f:
    pickle.dump(feature_names, f)

print("Done. Model saved to 'model.pkl', Scaler to 'scaler.pkl', Features to 'features.pkl'")
