import os
import re

from flask import Flask, jsonify, request
from flask_bcrypt import Bcrypt
from flask_cors import CORS
from flask_jwt_extended import JWTManager, create_access_token, get_jwt_identity, jwt_required

from database import get_connection, init_db
from emotion import detect_emotion_from_base64

EMAIL_REGEX = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")

app = Flask(__name__)
app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY", "change-me-in-production")
app.config["JWT_ACCESS_TOKEN_EXPIRES"] = 60 * 60 * 6

CORS(app)
bcrypt = Bcrypt(app)
jwt = JWTManager(app)
init_db()


def validate_email(email: str) -> bool:
    return bool(EMAIL_REGEX.match(email))


def validate_password(password: str) -> bool:
    return len(password) >= 6


@app.post("/register")
def register():
    payload = request.get_json(silent=True) or {}
    email = str(payload.get("email", "")).strip().lower()
    password = str(payload.get("password", ""))

    if not validate_email(email):
        return jsonify({"error": "Invalid email format."}), 400
    if not validate_password(password):
        return jsonify({"error": "Password must be at least 6 characters."}), 400

    connection = get_connection()
    cursor = connection.cursor()
    cursor.execute("SELECT id FROM users WHERE email = ?", (email,))
    if cursor.fetchone():
        connection.close()
        return jsonify({"error": "Email already registered."}), 409

    hashed_password = bcrypt.generate_password_hash(password).decode("utf-8")
    cursor.execute(
        "INSERT INTO users (email, password, preferred_language) VALUES (?, ?, ?)",
        (email, hashed_password, None),
    )
    connection.commit()
    connection.close()

    token = create_access_token(identity=email)
    return jsonify({"access_token": token, "email": email}), 201


@app.post("/login")
def login():
    payload = request.get_json(silent=True) or {}
    email = str(payload.get("email", "")).strip().lower()
    password = str(payload.get("password", ""))

    if not validate_email(email) or not password:
        return jsonify({"error": "Invalid credentials."}), 400

    connection = get_connection()
    cursor = connection.cursor()
    cursor.execute("SELECT email, password FROM users WHERE email = ?", (email,))
    user = cursor.fetchone()
    connection.close()

    if not user or not bcrypt.check_password_hash(user["password"], password):
        return jsonify({"error": "Invalid credentials."}), 401

    token = create_access_token(identity=user["email"])
    return jsonify({"access_token": token, "email": user["email"]}), 200


@app.post("/detect_emotion")
@jwt_required()
def detect_emotion():
    payload = request.get_json(silent=True) or {}
    image = str(payload.get("image", ""))
    if not image:
        return jsonify({"error": "Image is required."}), 400

    try:
        result = detect_emotion_from_base64(image)
        return jsonify(result), 200
    except ValueError as error:
        return jsonify({"error": str(error)}), 400
    except Exception:
        return jsonify({"error": "Emotion detection failed."}), 500


@app.get("/songs")
@jwt_required()
def songs():
    mood = str(request.args.get("mood", "")).strip().lower()
    language = str(request.args.get("language", "")).strip().lower()
    if not mood or not language:
        return jsonify({"error": "mood and language are required query params."}), 400

    connection = get_connection()
    cursor = connection.cursor()
    cursor.execute(
        """
        SELECT id, song_name, artist, language, mood, audio_url, thumbnail
        FROM songs
        WHERE lower(mood) = ? AND lower(language) = ?
        ORDER BY song_name ASC
        """,
        (mood, language),
    )
    results = [dict(row) for row in cursor.fetchall()]
    connection.close()
    return jsonify(results), 200


@app.post("/save_preference")
@jwt_required()
def save_preference():
    payload = request.get_json(silent=True) or {}
    preferred_language = str(payload.get("preferred_language", "")).strip()
    if not preferred_language:
        return jsonify({"error": "preferred_language is required."}), 400

    email = get_jwt_identity()
    connection = get_connection()
    cursor = connection.cursor()
    cursor.execute(
        "UPDATE users SET preferred_language = ? WHERE email = ?",
        (preferred_language, email),
    )
    connection.commit()
    connection.close()
    return jsonify({"message": "Preference saved successfully."}), 200


@app.get("/user/profile")
@jwt_required()
def user_profile():
    email = get_jwt_identity()
    connection = get_connection()
    cursor = connection.cursor()
    cursor.execute(
        "SELECT email, preferred_language FROM users WHERE email = ?",
        (email,),
    )
    user = cursor.fetchone()
    connection.close()
    if not user:
        return jsonify({"error": "User not found."}), 404
    return jsonify(dict(user)), 200


@app.errorhandler(404)
def not_found(_):
    return jsonify({"error": "Endpoint not found."}), 404


@app.errorhandler(500)
def internal_error(_):
    return jsonify({"error": "Internal server error."}), 500


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
