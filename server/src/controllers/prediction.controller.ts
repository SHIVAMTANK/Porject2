import { Request, Response } from 'express';
import { PitStopPredictionInput, CompoundPredictionInput } from '../types/prediction.types';
import { predictPitStop, predictCompound } from '../services/prediction.service';

export const pitStopPrediction = async (req: Request, res: Response) => {
  try {
    const input: PitStopPredictionInput = req.body;
    
    // Call prediction service
    const prediction = await predictPitStop(input);
    
    res.json({
      success: true,
      prediction,
      input,
    });
  } catch (error: any) {
    console.error('Pit Stop Prediction Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to make pit stop prediction',
      error: error.message,
    });
  }
};

export const compoundPrediction = async (req: Request, res: Response) => {
  try {
    const input: CompoundPredictionInput = req.body;
    
    // Call prediction service
    const prediction = await predictCompound(input);
    
    res.json({
      success: true,
      prediction,
      input,
    });
  } catch (error: any) {
    console.error('Compound Prediction Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to make compound prediction',
      error: error.message,
    });
  }
};

