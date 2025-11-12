import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface PitStopInput {
  LapNumber: number;
  TyreLife: number;
  FreshTyre: number;
  AirTemp: number;
  TrackTemp: number;
  Rainfall: number;
}

export interface CompoundInput {
  LapNumber: number;
  Position: number;
  TyreLife: number;
  FreshTyre: number;
  AirTemp: number;
  TrackTemp: number;
  Rainfall: number;
}

export interface PredictionResponse {
  success: boolean;
  prediction: any;
  input?: any;
  message?: string;
  error?: string;
}

export const predictPitStop = async (input: PitStopInput): Promise<any> => {
  try {
    const response = await api.post<PredictionResponse>('/predictions/pit-stop', input);
    return response.data.prediction;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data.message || 'Failed to predict pit stop');
    }
    throw new Error('Network error. Please check if the server is running.');
  }
};

export const predictCompound = async (input: CompoundInput): Promise<any> => {
  try {
    const response = await api.post<PredictionResponse>('/predictions/compound', input);
    return response.data.prediction;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data.message || 'Failed to predict compound');
    }
    throw new Error('Network error. Please check if the server is running.');
  }
};

export default api;

