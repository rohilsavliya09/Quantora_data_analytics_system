from flask import Flask
from flask_cors import CORS
import os
import json

from routes.Process import process_bp
from routes.download import download_bp
from routes.graph import graph_bp
from routes.Lin_models import Lin_model_bp
from routes.Knn_models import knn_model_bp
from routes.Poly_models import Poly_model_bp
from routes.Upload import upload_bp

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = 'uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

FILE_MAP_PATH = os.path.join(UPLOAD_FOLDER, 'file_map.json')
if not os.path.exists(FILE_MAP_PATH):
    with open(FILE_MAP_PATH, 'w', encoding='utf-8') as f:
        json.dump({}, f)

# Register routes
app.register_blueprint(process_bp)
app.register_blueprint(download_bp)
app.register_blueprint(upload_bp)
app.register_blueprint(Lin_model_bp)
app.register_blueprint(knn_model_bp)
app.register_blueprint(Poly_model_bp)
app.register_blueprint(graph_bp)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
