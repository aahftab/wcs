import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';

dotenv.config();

const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
  throw new Error('JWT_SECRET is not defined');
}

export const signToken = (payload, options = {}) => {
  return jwt.sign(payload, jwtSecret, { expiresIn: '12h', ...options });
};

export const verifyToken = (token) => {
  return jwt.verify(token, jwtSecret);
};
