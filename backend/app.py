from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # allow calls from frontend service

@app.route("/api/submit", methods=["POST"])
def submit():
    # accept JSON body or form-data
    data = {}
    if request.is_json:
        data = request.get_json()
    else:
        data = request.form.to_dict()

    name = data.get("name")
    email = data.get("email")
    message = data.get("message")

    # Basic validation
    if not name or not email or not message:
        return jsonify({"success": False, "error": "name, email and message required"}), 400

    # Here you would normally save to DB or process the data.
    # For demo return it back
    response = {
        "success": True,
        "received": {
            "name": name,
            "email": email,
            "message": message
        }
    }
    return jsonify(response), 200

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
