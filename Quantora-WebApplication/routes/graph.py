from flask import Blueprint, request, jsonify

graph_bp = Blueprint('graph', __name__)

@graph_bp.route("/receive-data-graph/<fileId>", methods=["POST"])
def receive_data():
    data = request.get_json()

    file_id = data.get("fileId")
    target_columns = data.get("targetColumns", [])
    visualizations = data.get("visualizations", [])

    for i in visualizations:
        if i == "Box Plot":
            print("")
        elif i == "Scatter Matrix":
            print("")
        elif i == "Correlation Heatmap":
            print("")
        elif i == "Bar Chart":
            print("")
        elif i == "Count Plot":
            print("")
        elif i == "Pie Char":
            print("")
        elif i == "Line Plot":
            print("")
        else:
            continue

    return jsonify({
        "status": "success",
        "message": "Data separated successfully", 
        "fileId": file_id,
        "targetColumns": target_columns,
        "visualizations": visualizations
    }), 200
