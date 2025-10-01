from flask import Flask
from flask_cors import CORS
from routes.case_routes import case_bp

app = Flask(__name__)
CORS(app)
app.register_blueprint(case_bp)

if __name__ == "__main__":
    app.run(debug=True, port=8000)
