import { body, ValidationChain } from 'express-validator';

export const pitStopPredictionValidator: ValidationChain[] = [
  body('LapNumber')
    .isInt({ min: 1 })
    .withMessage('LapNumber must be a positive integer'),
  
  body('TyreLife')
    .isFloat({ min: 0 })
    .withMessage('TyreLife must be a non-negative number'),
  
  body('FreshTyre')
    .isIn([0, 1])
    .withMessage('FreshTyre must be either 0 or 1'),
  
  body('AirTemp')
    .isFloat()
    .withMessage('AirTemp must be a valid float number'),
  
  body('TrackTemp')
    .isFloat()
    .withMessage('TrackTemp must be a valid float number'),
  
  body('Rainfall')
    .isIn([0, 1])
    .withMessage('Rainfall must be either 0 or 1'),
];

export const compoundPredictionValidator: ValidationChain[] = [
  body('LapNumber')
    .isInt({ min: 1 })
    .withMessage('LapNumber must be a positive integer'),
  
  body('Position')
    .isInt({ min: 1 })
    .withMessage('Position must be a positive integer'),
  
  body('TyreLife')
    .isFloat({ min: 0 })
    .withMessage('TyreLife must be a non-negative number'),
  
  body('FreshTyre')
    .isIn([0, 1])
    .withMessage('FreshTyre must be either 0 or 1'),
  
  body('AirTemp')
    .isFloat()
    .withMessage('AirTemp must be a valid float number'),
  
  body('TrackTemp')
    .isFloat()
    .withMessage('TrackTemp must be a valid float number'),
  
  body('Rainfall')
    .isIn([0, 1])
    .withMessage('Rainfall must be either 0 or 1'),
];

