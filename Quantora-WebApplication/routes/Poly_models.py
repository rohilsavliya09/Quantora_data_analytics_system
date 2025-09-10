from flask import Blueprint, request, jsonify
import os
import json
import pandas as pd
from utils.PolynomialRegression import auto_poly_regression

Poly_model_bp = Blueprint('Poly_models', __name__)

UPLOAD_FOLDER = 'uploads'
FILE_MAP_PATH = os.path.join(UPLOAD_FOLDER, 'file_map.json')

@Poly_model_bp.route("/receive-poly-data/<file_id>", methods=["POST"])
def receive_data(file_id):
    # Request JSON data
    data = request.get_json()
    if data is None:
        return jsonify({"error": "No JSON data received"}), 400

    # Changed to expect single targetColumn instead of array
    target_column = data.get("targetColumn", "")
    if not target_column:
        return jsonify({"error": "No target column specified"}), 400

    model_items = data.get("modelItems", {})
    polynomial_models = model_items.get("polynomial", [])
    
    try:
        with open(FILE_MAP_PATH, 'r') as f:
            file_map = json.load(f)
    except FileNotFoundError:
        return jsonify({"error": "file_map.json not found"}), 500
    except json.JSONDecodeError:
        return jsonify({"error": "file_map.json is invalid"}), 500

    file_name = file_map.get(file_id)
    if not file_name:
        return jsonify({"error": "File ID not found"}), 404

    base_name = file_name.rsplit('.', 1)[0]
    clean_file_path = os.path.join(UPLOAD_FOLDER, f"{base_name}_clean.csv")

    if not os.path.isfile(clean_file_path):
        return jsonify({"error": f"Cleaned CSV file not found at {clean_file_path}"}), 404

    try:
        df = pd.read_csv(clean_file_path)
        # Verify target column exists in dataframe
        if target_column not in df.columns:
            return jsonify({"error": f"Target column '{target_column}' not found in data"}), 400
    except Exception as e:
        return jsonify({"error": f"Error reading CSV file: {str(e)}"}), 500

    if df is not None and not df.empty:
        try:
            # Pass single column name as array (assuming auto_poly_regression expects array)
            final_Data = auto_poly_regression(df, target_column)
        except Exception as e:
            return jsonify({"error": f"Error in polynomial regression: {str(e)}"}), 500
    else:
        return jsonify({"error": "DataFrame is empty"}), 400

    return jsonify({
        "Final_Data": final_Data
    }), 200