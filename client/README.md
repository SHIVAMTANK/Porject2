# Racing Predictions Client

React frontend for F1 Pit Stop and Compound Prediction models.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (optional, defaults to localhost:5000):
```bash
REACT_APP_API_URL=http://localhost:5000/api
```

3. Start the development server:
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## Features

- **Pit Stop Prediction**: Predict optimal pit stop timing
- **Compound Prediction**: Predict optimal tire compound selection
- Responsive design
- Real-time predictions via API

## Development

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests

## API Integration

The frontend communicates with the backend API at `http://localhost:5000/api` by default. Make sure the backend server is running before making predictions.

