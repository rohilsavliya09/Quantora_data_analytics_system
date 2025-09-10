from flask import Blueprint, request, jsonify
import uuid
import os
import json

upload_bp = Blueprint('upload', __name__)

UPLOAD_FOLDER = 'uploads'
FILE_MAP_PATH = os.path.join(UPLOAD_FOLDER, 'file_map.json')

@upload_bp.route('/upload', methods=['POST'])
def upload_file():
    if 'file' not in request.files:
        return jsonify({'error': 'No file uploaded'}), 400

    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400
    if not file.filename.lower().endswith('.csv'):
        return jsonify({'error': 'Only CSV files are allowed'}), 400

    try:
        file_id = str(uuid.uuid4())
        original_filename = file.filename
        filepath = os.path.join(UPLOAD_FOLDER, f"{file_id}.csv")
        file.save(filepath)

        with open(FILE_MAP_PATH, 'r+', encoding='utf-8') as f:
            file_map = json.load(f)
            file_map[file_id] = original_filename
            f.seek(0)
            json.dump(file_map, f, indent=4)
            f.truncate()

        return jsonify({
            'file_id': file_id,
            'message': 'File uploaded successfully',
            'original_filename': original_filename
        })

    except Exception as e:
        print(f"Exception during file upload: {str(e)}")
        return jsonify({'error': str(e)}), 500
