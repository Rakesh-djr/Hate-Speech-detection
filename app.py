import os
import requests
from flask import Flask, jsonify, render_template
from dotenv import load_dotenv

load_dotenv()

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
app = Flask(__name__, template_folder=os.path.join(BASE_DIR, 'templates'), static_folder=os.path.join(BASE_DIR, 'static'))



YOUTUBE_API_KEY = os.environ.get('YOUTUBE_API_KEY')



BASE_URL = "https://www.googleapis.com/youtube/v3/commentThreads"

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/youtube/comments/<video_id>', methods=['GET'])
def get_youtube_comments(video_id):
    if not YOUTUBE_API_KEY:
        return jsonify({"error": {"error": {"message": "Missing YOUTUBE_API_KEY. Set it to a valid YouTube Data API key."}}}), 500
    params = {
        "part": "snippet",
        "videoId": video_id,
        "key": YOUTUBE_API_KEY,
        "maxResults": 20
    }
    
    try:
        response = requests.get(BASE_URL, params=params, timeout=10)
        data = response.json()
        
        if response.status_code != 200:
            return jsonify({"error": data}), response.status_code
        
        comments = [
            {
                "author": item["snippet"]["topLevelComment"]["snippet"]["authorDisplayName"],
                "comment": item["snippet"]["topLevelComment"]["snippet"]["textDisplay"]
            }
            for item in data.get("items", [])
        ]
        
        return jsonify({"video_id": video_id, "comments": comments})
    
    except requests.exceptions.Timeout:
        return jsonify({"error": {"message": "Request to YouTube API timed out. Please try again."}}), 504
    except requests.exceptions.ConnectionError:
        return jsonify({"error": {"message": "Failed to connect to YouTube API. Please check your internet connection."}}), 503
    except requests.exceptions.RequestException as e:
        return jsonify({"error": {"message": f"An error occurred: {str(e)}"}}), 500
    except (KeyError, ValueError) as e:
        return jsonify({"error": {"message": "Invalid response from YouTube API."}}), 500

if __name__ == '__main__':
    debug_mode = os.environ.get('FLASK_DEBUG', 'False').lower() == 'true'
    app.run(host='0.0.0.0', port=5000, debug=debug_mode)
