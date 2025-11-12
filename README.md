# 🏎️ Racing Predictions - MERN Stack Application

Full-stack MERN (MongoDB, Express, React, Node.js) application for F1 Racing Predictions including Pit Stop and Compound Prediction models using Machine Learning.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [API Documentation](#api-documentation)
- [Model Integration](#model-integration)
- [Development](#development)
- [Contributing](#contributing)
- [License](#license)

## Project Structure

```
racing-predictions/
├── server/          # Backend (Node.js/Express/TypeScript)
├── client/          # Frontend (React/TypeScript)
└── README.md
```

## Features

### Pit Stop Prediction
Predicts optimal pit stop timing based on:
- Lap Number
- Tyre Life
- Fresh Tyre Status
- Air Temperature
- Track Temperature
- Rainfall

### Compound Prediction
Predicts optimal tire compound selection based on:
- Lap Number
- Position
- Tyre Life
- Fresh Tyre Status
- Air Temperature
- Track Temperature
- Rainfall

## Setup Instructions

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
PORT=5000
NODE_ENV=development
```

4. Start the development server:
```bash
npm run dev
```

The backend API will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Create a `.env` file:
```bash
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Health Check
- `GET /api/health` - Check if server is running

### Pit Stop Prediction
- `POST /api/predictions/pit-stop`
  - Request Body:
    ```json
    {
      "LapNumber": 10,
      "TyreLife": 25.5,
      "FreshTyre": 0,
      "AirTemp": 22.5,
      "TrackTemp": 35.0,
      "Rainfall": 0
    }
    ```

### Compound Prediction
- `POST /api/predictions/compound`
  - Request Body:
    ```json
    {
      "LapNumber": 10,
      "Position": 5,
      "TyreLife": 25.5,
      "FreshTyre": 0,
      "AirTemp": 22.5,
      "TrackTemp": 35.0,
      "Rainfall": 0
    }
    ```

## Data Types

| Feature Name | Type | Description |
|--------------|------|-------------|
| LapNumber | Integer | Current lap number |
| Position | Integer | Current race position (Compound only) |
| TyreLife | Float/Integer | Tyre life remaining |
| FreshTyre | Integer (0 or 1) | Whether tyres are fresh |
| AirTemp | Float | Air temperature in °C |
| TrackTemp | Float | Track temperature in °C |
| Rainfall | Integer (0 or 1) | Whether it's raining |

## Model Integration

To integrate your actual ML models:

1. Update `server/src/services/prediction.service.ts`
2. Load your trained model (XGBoost, TensorFlow, etc.)
3. Preprocess input data to match training format
4. Run inference
5. Postprocess and return predictions

Example integration points:
- For Python models: Use child processes or REST API calls
- For TensorFlow.js: Load model directly in Node.js
- For XGBoost: Use Python child process or XGBoost JavaScript bindings

## Development

### Backend
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server

### Frontend
- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **TypeScript** - Type-safe JavaScript
- **Express Validator** - Input validation
- **CORS** - Cross-origin resource sharing
- **tsx** - TypeScript execution

### Frontend
- **React** - UI library
- **TypeScript** - Type-safe JavaScript
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Git

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/racing-predictions.git
   cd racing-predictions
   ```

2. **Install backend dependencies:**
   ```bash
   cd server
   npm install
   ```

3. **Install frontend dependencies:**
   ```bash
   cd ../client
   npm install
   ```

### Running the Application

1. **Start the backend server:**
   ```bash
   cd server
   npm run dev
   ```
   The backend API will run on `http://localhost:5000`

2. **Start the frontend (in a new terminal):**
   ```bash
   cd client
   npm start
   ```
   The frontend will run on `http://localhost:3000`

## 📝 API Documentation

### Health Check
- **GET** `/api/health` - Check if server is running

### Pit Stop Prediction
- **POST** `/api/predictions/pit-stop`
  - **Request Body:**
    ```json
    {
      "LapNumber": 10,
      "TyreLife": 25.5,
      "FreshTyre": 0,
      "AirTemp": 22.5,
      "TrackTemp": 35.0,
      "Rainfall": 0
    }
    ```
  - **Response:**
    ```json
    {
      "success": true,
      "prediction": {
        "shouldPitStop": true,
        "confidence": 0.85,
        "recommendedLap": 15,
        "timestamp": "2024-01-01T00:00:00.000Z"
      }
    }
    ```

### Compound Prediction
- **POST** `/api/predictions/compound`
  - **Request Body:**
    ```json
    {
      "LapNumber": 10,
      "Position": 5,
      "TyreLife": 25.5,
      "FreshTyre": 0,
      "AirTemp": 22.5,
      "TrackTemp": 35.0,
      "Rainfall": 0
    }
    ```
  - **Response:**
    ```json
    {
      "success": true,
      "prediction": {
        "recommendedCompound": "Medium",
        "probabilities": {
          "Soft": 0.25,
          "Medium": 0.35,
          "Hard": 0.20,
          "Intermediate": 0.05,
          "Wet": 0.0
        },
        "confidence": 0.78,
        "timestamp": "2024-01-01T00:00:00.000Z"
      }
    }
    ```

## 🤖 Model Integration

To integrate your actual ML models (XGBoost, TensorFlow, etc.):

1. Update `server/src/services/prediction.service.ts`
2. Load your trained model
3. Preprocess input data to match training format
4. Run inference
5. Postprocess and return predictions

For detailed integration instructions, see the [Model Integration Guide](MODEL_INTEGRATION.md).

## 🧪 Testing

```bash
# Backend tests
cd server
npm test

# Frontend tests
cd client
npm test
```

## 📦 Building for Production

```bash
# Build backend
cd server
npm run build
npm start

# Build frontend
cd client
npm run build
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👤 Author

Your Name - [GitHub](https://github.com/your-username)

## 🙏 Acknowledgments

- F1 Data Analysis Community
- Machine Learning Community
- Open Source Contributors

