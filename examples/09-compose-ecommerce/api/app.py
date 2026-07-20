from flask import Flask, jsonify
import os

app = Flask(__name__)

@app.route('/')
def home():
    return jsonify({
        "service": "api",
        "message": "Hello from the API service!",
        "database": os.getenv("DATABASE", "not set")
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
