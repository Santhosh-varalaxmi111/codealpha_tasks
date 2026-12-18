
from flask import Flask, render_template, request, jsonify
import requests

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/translate", methods=["POST"])
def translate():
    try:
        data = request.get_json()

        text = data.get("text", "").strip()
        source = data.get("source", "en")
        target = data.get("target", "te")

        if not text:
            return jsonify({"error": "Please enter text to translate."}), 400

        if source == target:
            return jsonify({"translated_text": text})

        url = "https://api.mymemory.translated.net/get"

        params = {
            "q": text,
            "langpair": f"{source}|{target}"
        }

        response = requests.get(url, params=params, timeout=15)
        response.raise_for_status()

        result = response.json()

        translated_text = result["responseData"]["translatedText"]

        if result.get("responseStatus") != 200:
            return jsonify({"error": "Translation failed. Try again."}), 400

        return jsonify({"translated_text": translated_text})

    except requests.RequestException:
        return jsonify({"error": "Unable to connect to translation service."}), 503

    except Exception:
        return jsonify({"error": "Something went wrong."}), 500


if __name__ == "__main__":
    app.run(debug=True)