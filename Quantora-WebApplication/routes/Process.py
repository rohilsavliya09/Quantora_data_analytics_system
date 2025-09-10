from flask import Blueprint, request, jsonify
import pandas as pd
import os
import json
import io

from utils.duplicates import remove_duplicates
from utils.cleaner import clean_data
from utils.dtype_checker import check_dtypes
from utils.dtype_converter import convert_dtypes
from utils.outlayer import out_layer

process_bp = Blueprint('process', __name__)

UPLOAD_FOLDER = 'uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

FILE_MAP_PATH = os.path.join(UPLOAD_FOLDER, 'file_map.json')

@process_bp.route('/process/<action>', methods=['POST'])
def process_step(action):
    data = request.json
    file_id = data.get('file_id')

    if not os.path.exists(FILE_MAP_PATH):
        return jsonify({'error': 'File map not found'}), 404

    with open(FILE_MAP_PATH, 'r', encoding='utf-8') as f:
        file_map = json.load(f)

    original_filename = file_map.get(file_id)
    if not original_filename:
        return jsonify({'error': 'File ID not found'}), 404

    filepath = os.path.join(UPLOAD_FOLDER, f"{file_id}.csv")
    if not os.path.exists(filepath):
        return jsonify({'error': 'File not found'}), 404

    try:
        df = pd.read_csv(filepath, dtype=str, quotechar='"', skip_blank_lines=True, on_bad_lines='skip')
        output = ""
        Data_Type = None

        if action == "remove_duplicates":
            output, df = remove_duplicates(df, None)

        elif action == "clean_data":
            output, df = clean_data(df, None)

        elif action == "check_dtypes":
            output, df = check_dtypes(df)

        elif action == "convert_dtypes":
            output, df, Data_Type = convert_dtypes(df, None)

        elif action == "outlayer":
            if Data_Type is None:
                return jsonify({'error': 'Data_Type not defined. Please run convert_dtypes first.'}), 400
            output, df = out_layer(df, Data_Type)

        elif action == "save_data":
            if Data_Type is None:
                output, df, Data_Type = convert_dtypes(df, None)
            base, ext = os.path.splitext(original_filename)
            cleaned_name = base + '_clean' + ext
            cleaned_path = os.path.join(UPLOAD_FOLDER, cleaned_name)
            df.to_csv(cleaned_path, index=False)
            output = f"Data saved as {cleaned_name} with converted data types"

        else:
            return jsonify({'error': 'Invalid action'}), 400
        
        csv_buffer = io.StringIO()
        df.to_csv(csv_buffer,index=False)
        csv_data = csv_buffer.getvalue()
        return jsonify({'output': output, 'success': True,"csv_data":csv_data})

    except Exception as e:
        return jsonify({'error': str(e)}), 500
