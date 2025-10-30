from . import auth
from flask import jsonify, request, make_response
from flask_jwt_extended import jwt_required, get_jwt_identity, set_access_cookies, set_refresh_cookies
from app.models.user import User
from flask_jwt_extended import create_access_token, create_refresh_token
from werkzeug.security import check_password_hash

@auth.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    official_id = data.get('official_id').strip().lower()
    username = data.get('username').strip().lower()
    password = data.get('password').strip()

    user = User.query.filter_by(official_id=official_id).first()
    if not user or not check_password_hash(user.password_hash, password):
        return jsonify({"msg" : "INVALID_CREDENTIALS"}), 401
    access_token = create_access_token(identity=user.id)
    refresh_token = create_refresh_token(identity=user.id)
    role = user.role

    response = make_response(jsonify({"role": role, "username": username, "official_id": official_id}), 200)

    set_access_cookies(response, access_token)
    set_refresh_cookies(response, refresh_token)

    return response

@auth.route('/refresh', methods=['POST'])
@jwt_required(refresh=True, locations=["cookies"])
def refresh_token():
    current_user_identity = get_jwt_identity()
    access_token = create_access_token(identity=current_user_identity)
    response = jsonify({"msg": "token refreshed"})
    set_access_cookies(response, access_token)
    
    return response
