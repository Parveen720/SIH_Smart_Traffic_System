from . import main
from flask import current_app, jsonify

@main.route('/health', methods=['GET'])
def health_check():
    try:
        redis_status=current_app.redis.ping()
        return jsonify({"status": "ok", "redis" : redis_status}), 200
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500