# YouTube Comment Extractor

## Overview
A Flask web application that extracts and displays comments from YouTube videos. Users can paste any YouTube video URL, and the application will fetch and display the comments in a beautiful, responsive interface.

**Status**: Fully functional and ready to use
**Created**: November 12, 2025

## Features
- YouTube URL input with multiple format support (youtube.com/watch?v=ID, youtu.be/ID, youtube.com/embed/ID)
- Automatic video ID extraction from URLs
- Fetches up to 20 comments per video using YouTube Data API v3
- Clean, responsive UI with YouTube-inspired design
- Real-time loading indicators
- Error handling for invalid URLs and API failures
- Mobile-responsive layout

## Project Architecture

### Backend (Flask)
- **app.py**: Main Flask application
  - Routes:
    - `/` - Serves the main HTML page
    - `/youtube/comments/<video_id>` - API endpoint that fetches comments from YouTube
  - Uses YouTube Data API v3 to retrieve comment data
  - Returns JSON response with author names and comment text

### Frontend
- **templates/index.html**: Main HTML template with form and comment display sections
- **static/style.css**: Responsive CSS with purple gradient background and YouTube-inspired red accents
- **static/script.js**: JavaScript for:
  - URL validation and video ID extraction
  - API calls to backend
  - Dynamic comment rendering
  - Loading states and error handling

## Dependencies
- Flask 3.0.0 - Web framework
- requests 2.31.0 - HTTP library for API calls

## API Key & Security
The application uses a YouTube Data API key to fetch comments. For security:
- The API key should be stored in the `YOUTUBE_API_KEY` environment variable
- Debug mode is disabled by default; set `FLASK_DEBUG=true` to enable for development
- All comment text is HTML-escaped to prevent XSS attacks
- Network errors and API failures are handled gracefully with user-friendly messages

## Recent Changes
- November 12, 2025: Initial project creation with full functionality

## How It Works
1. User pastes a YouTube video URL in the input field
2. JavaScript extracts the video ID using regex patterns
3. Frontend sends a request to `/youtube/comments/<video_id>`
4. Backend calls YouTube Data API v3 with the video ID
5. API returns up to 20 comments with author names
6. Frontend displays comments in styled cards with author names and comment text

## Running the Application
The Flask app runs on `0.0.0.0:5000` with debug mode enabled. The workflow is configured to start automatically.
