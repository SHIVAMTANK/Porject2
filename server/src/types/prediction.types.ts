export interface PitStopPredictionInput {
  LapNumber: number;
  TyreLife: number;
  FreshTyre: 0 | 1;
  AirTemp: number;
  TrackTemp: number;
  Rainfall: 0 | 1;
}

export interface CompoundPredictionInput {
  LapNumber: number;
  Position: number;
  TyreLife: number;
  FreshTyre: 0 | 1;
  AirTemp: number;
  TrackTemp: number;
  Rainfall: 0 | 1;
}

export interface PredictionResponse {
  success: boolean;
  prediction?: any;
  message?: string;
  error?: string;
}

