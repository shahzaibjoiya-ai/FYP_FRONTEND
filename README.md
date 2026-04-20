# Deepfake Detection Frontend

A Next.js frontend application for detecting deepfake images and videos.

## Project Structure

```
├── pages/
│   ├── api/
│   │   └── detect.js          # API route for detection
│   ├── _app.jsx               # Next.js App wrapper
│   └── index.jsx              # Home page
├── components/
│   └── DetectionForm.jsx       # Main detection form component
├── styles/
│   └── detection.css          # Component styling
├── package.json
├── next.config.js
└── README.md
```

## Features

- Upload and analyze images and videos
- Real-time deepfake detection using Flask API backend
- Visual results with probability charts
- Confidence scoring
- Responsive UI with Recharts visualization

## Installation

1. Install dependencies:
```bash
npm install
```

2. Ensure the Flask backend API is running on `http://localhost:5000`

## Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Build for Production

```bash
npm run build
npm start
```

## API Integration

The frontend connects to the Flask backend at:
- `http://localhost:5000/api/detect-image` - For image detection
- `http://localhost:5000/api/detect-video` - For video detection

## Dependencies

- **Next.js 14** - React framework
- **React 18** - UI library
- **Recharts** - Data visualization charts

## Usage

1. Navigate to `http://localhost:3000`
2. Select an image or video file
3. Click "Detect" to analyze the file
4. View results including probability scores and classification
