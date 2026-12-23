from flask import Flask, send_from_directory

app = Flask(__name__)

@app.route("/")
def home():
    return send_from_directory(".", "index.html")

@app.route("/api/status")
def status():
    return {"message": "Backend connected successfully!"}

if __name__ == "__main__":
    app.run()