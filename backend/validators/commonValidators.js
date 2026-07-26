import { param } from 'express-validator';
import mongoose from 'mongoose';

export const validateMongoId = (paramName = 'id') => {
  return param(paramName)
    .custom((value) => mongoose.Types.ObjectId.isValid(value))
    .withMessage(`Invalid ${paramName} format`);
};

export default { validateMongoId };
