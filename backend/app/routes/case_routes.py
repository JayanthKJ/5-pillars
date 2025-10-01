from flask import Blueprint, request, jsonify
from services.blockchain_service import register_case, get_case
import time

case_bp = Blueprint("case", __name__)

@case_bp.route("/register", methods=["POST"])
def register():
    data = request.json
    complaint_id = data.get("complaintID")
    user_id = data.get("userID")
    timestamp = str(int(time.time()))

    result = register_case(complaint_id, user_id, timestamp)
    return jsonify(result), 201

@case_bp.route("/case/<case_key>", methods=["GET"])
def get_case_route(case_key):
    try:
        case_data = get_case(case_key)
        return jsonify(case_data), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 404
