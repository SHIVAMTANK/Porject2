import express from 'express';
import { pitStopPrediction, compoundPrediction } from '../controllers/prediction.controller';
import { pitStopPredictionValidator, compoundPredictionValidator } from '../validators/prediction.validator';
import { validate } from '../middleware/validation.middleware';

const router = express.Router();

// Pit Stop Prediction endpoint
router.post('/pit-stop', pitStopPredictionValidator, validate, pitStopPrediction);

// Compound Prediction endpoint
router.post('/compound', compoundPredictionValidator, validate, compoundPrediction);

export default router;

