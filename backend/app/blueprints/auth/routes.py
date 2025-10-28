from . import auth
from flask import jsonify, request
from app.models.user import User
from flask_jwt_extended import create_access_token
from werkzeug.security import check_password_hash

@auth.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    official_id = data.get('official_id').strip()
    username = data.get('username').strip()
    password = data.get('password').strip()

    user = User.query.filter_by(official_id=official_id).first()
    if not user or not check_password_hash(user.password_hash, password):
        return jsonify({"msg" : "INVALID_CREDENTIALS"}), 401
    access_token = create_access_token(identity=user.id)

    clean_official_id = user.official_id.strip() if user.official_id else ""
    clean_username = user.username.strip() if user.username else ""

    role = user.role
    return jsonify({"access_token": access_token, "role": role, "username": clean_username, "official_id": clean_official_id}), 200