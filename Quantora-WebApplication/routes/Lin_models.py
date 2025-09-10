from flask import Blueprint, request, jsonify
import os
import json
import pandas as pd
from utils.LinearRegression import auto_regression

Lin_model_bp = Blueprint('Lin_models', __name__)

UPLOAD_FOLDER = 'uploads'
FILE_MAP_PATH = os.path.join(UPLOAD_FOLDER, 'file_map.json')

@Lin_model_bp.route("/receive-Lin-data/<file_id>", methods=["POST"])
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
    linear_models = model_items.get("linear", [])
    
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
    except Exception as e:
        return jsonify({"error": f"Error reading CSV file: {str(e)}"}), 500

    if df is not None and not df.empty:
        # Pass single column name as array (assuming auto_regression expects array)
        print(df)
        print(target_column)
        final_Data = auto_regression(df, target_column)
    else:
        return jsonify({"error": "DataFrame is empty"}), 400

    print("Final Data:", final_Data)
    return jsonify({
        "Final_Data": final_Data
    }), 200