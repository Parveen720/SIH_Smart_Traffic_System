from . import intersections
import json
from flask import current_app, request, jsonify

@intersections.route("<intersection_id>/data", methods=["POST"])
def put_data(intersection_id):
    data = request.get_json()

    if not intersection_id:
        return jsonify({"error": "Missing intersection_id"}), 400

    if not data:
        return jsonify({"error": "No data provided"}), 400

    clean_data = {
        k: json.dumps(v) if isinstance(v, (dict, list)) else v
        for k, v in data.items()
    }
    current_app.redis.hset(f"intersection:{intersection_id}", mapping=clean_data)
    return jsonify({"status": "success"}), 200