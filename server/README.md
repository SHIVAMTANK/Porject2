# Racing Predictions Server

Backend API for F1 Pit Stop and Compound Prediction models.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
PORT=5000
NODE_ENV=development
```

3. Run the development server:
```bash
npm run dev
```

## API Endpoints

### Health Check
- `GET /api/health` - Check if server is running

### Pit Stop Prediction
- `POST /api/predictions/pit-stop`
  - Body: `{ LapNumber, TyreLife, FreshTyre, AirTemp, TrackTemp, Rainfall }`

### Compound Prediction
- `POST /api/predictions/compound`
  - Body: `{ LapNumber, Position, TyreLife, FreshTyre, AirTemp, TrackTemp, Rainfall }`

## Model Integration

To integrate your actual ML models:

1. Update `src/services/prediction.service.ts`
2. Load your trained model (XGBoost, TensorFlow, etc.)
3. Preprocess input data
4. Run inference
5. Return predictions

## Development

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server

