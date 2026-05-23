import os
import sys
import pandas as pd
import numpy as np
from flask import Flask, request, jsonify, render_template

# Add workspace to system path to ensure relative imports from src work
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from src.preprocess import modify_df, align_columns
from src.predict import class_predict_detailed

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/api/classify', methods=['POST'])
def classify():
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "No input data provided"}), 400

        required_keys = ['alpha', 'delta', 'u', 'g', 'r', 'i', 'z']
        missing_keys = [key for key in required_keys if key not in data]
        if missing_keys:
            return jsonify({"error": f"Missing required parameter(s): {', '.join(missing_keys)}"}), 400

        # Extract values and convert to safe float
        try:
            alpha = float(data['alpha'])
            delta = float(data['delta'])
            u = float(data['u'])
            g = float(data['g'])
            r = float(data['r'])
            i = float(data['i'])
            z = float(data['z'])
        except ValueError:
            return jsonify({"error": "Invalid numeric input. All values must be valid numbers."}), 400

        # Map inputs to standard columns expected by modify_df
        cols = ['alpha', 'delta', 'UV_filter', 'green_filter', 'red_filter', 'near_IR_filter', 'IR_filter']
        input_data = [alpha, delta, u, g, r, i, z]

        input_df = pd.DataFrame([input_data], columns=cols)
        modified_df = modify_df(input_df)
        aligned_df = align_columns(modified_df)
        aligned_df.fillna(0, inplace=True)

        # Run model inference and get structured classification + redshift metrics
        result = class_predict_detailed(aligned_df)

        return jsonify({
            "status": "success",
            "data": result
        })

    except Exception as e:
        return jsonify({
            "status": "error",
            "error": str(e)
        }), 500

if __name__ == '__main__':
    # Print launch banners
    print("="*60)
    print("      ASTROML COSMIC ANALYTICS SERVER LAUNCHED SUCCESSFUL      ")
    print("      Local Web Interface: http://127.0.0.1:5000               ")
    print("="*60)
    app.run(host='127.0.0.1', port=5000, debug=True)
