# Notes AI App

## Overview
The Notes AI App is a web application that allows users to upload their notes and interact with Gemini AI to get answers based on the provided content. This project aims to enhance the learning experience by providing quick access to information from user-uploaded notes.

## Features
- **File Upload**: Users can upload their notes in various formats.
- **AI Interaction**: Users can ask questions related to their notes and receive answers powered by Gemini AI.
- **Notes Display**: A user-friendly interface to view uploaded notes.

## Project Structure
```
notes-ai-app
├── src
│   ├── index.html          # Main HTML document
│   ├── index.css           # Styles for the application
│   ├── index.js            # Entry point for JavaScript
│   ├── components          # React components
│   │   ├── uploadSection.js # Component for file uploads
│   │   ├── chatSection.js   # Component for chat interface
│   │   └── notesList.js     # Component for displaying notes
│   └── api                 # API interaction
│       └── geminiClient.js  # Functions for Gemini AI API
├── .env.example            # Environment variable template
├── package.json            # npm configuration file
└── README.md               # Project documentation
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd notes-ai-app
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage
1. Create a `.env` file based on the `.env.example` template and add your API keys and configuration settings.
2. Start the application:
   ```
   npm start
   ```
3. Open your browser and go to `http://localhost:3000` to access the application.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.