from app.extensions import db
from app.models.user import User
from werkzeug.security import generate_password_hash
from flask_jwt_extended import verify_jwt_in_request, get_jwt
from functools import wraps
from flask import jsonify

def admin_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        verify_jwt_in_request()
        claims = get_jwt()
        if claims.get("role") != "admin":
            return jsonify({"msg": "ADMIN_PRIVILEGES_REQUIRED"}), 403
        return f(*args, **kwargs)
    
    return decorated_function

def get_all_users():
    users = User.query.all()
    return [user.to_dict() for user in users]

def create_user(data):
    official_id = data.get("official_id").strip().lower()
    username = data.get("username").strip().lower()
    role = data.get("role").strip().lower()
    password_hash = generate_password_hash(data.get("password").strip())

    new_user = User(official_id=official_id, username=username, password_hash=password_hash, role=role)
    db.session.add(new_user)
    db.session.commit()
    return new_user

def update_user(user_id,data):
    user = User.query.get(user_id)
    if not user:
        return None 

    if "official_id" in data:
        user.official_id = data["official_id"]
    if "username" in data:
        user.username = data["username"]
    if "role" in data:
        user.role = data["role"]
    if "password" in data:
        user.password_hash = generate_password_hash(data["password"])

    db.session.commit()
    return user

def delete_user(user_id):
    # TODO : Add recovery mechanism
    user = User.query.get(user_id)
    if not user:
        return None  

    db.session.delete(user)
    db.session.commit()
    return True