from flask import Blueprint, jsonify, send_file
import os
import json

download_bp = Blueprint('download', __name__)

UPLOAD_FOLDER = 'uploads'
FILE_MAP_PATH = os.path.join(UPLOAD_FOLDER, 'file_map.json')

@download_bp.route('/download/<file_id>', methods=['GET'])
def download_cleaned_csv(file_id):
    try:
        if os.path.exists(FILE_MAP_PATH):
            with open(FILE_MAP_PATH, 'r', encoding='utf-8') as f:
                file_map = json.load(f)
            original_name = file_map.get(file_id, f"{file_id}.csv")
        else:
            original_name = f"{file_id}.csv"

        base, ext = os.path.splitext(original_name)
        cleaned_name = base + '_clean' + ext
        cleaned_path = os.path.join(UPLOAD_FOLDER, cleaned_name)

        if os.path.exists(cleaned_path):
            return send_file(cleaned_path, as_attachment=True, download_name=cleaned_name)
        else:
            return jsonify({'error': 'Cleaned file not found. Please run cleaning steps first.'}), 404

    except Exception as e:
        return jsonify({'error': str(e)}), 500
