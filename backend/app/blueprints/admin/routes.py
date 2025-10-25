from . import admin
from .helpers import *
from flask import jsonify, request

@admin.route('/users', methods=['GET', 'POST', 'PUT', 'DELETE'])
def manage_users():
    if request.method == 'GET':
        users = get_all_users()
        return jsonify(users), 200
    
    elif request.method == 'POST':
        data = request.get_json()
        new_user = create_user(data)

        user_data = new_user.to_dict()
        return jsonify(user_data), 201

    elif request.method == 'PUT':
        data = request.get_json()
        updated_user = update_user(data)
        return jsonify(updated_user), 200

    elif request.method == 'DELETE':
        data = request.get_json()
        user_id = data.get("id")
        delete_user(user_id)
        return jsonify({"message": f"User with id {user_id} deleted"}), 200