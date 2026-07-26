import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import ApiError from '../utils/ApiError.js';
import STATUS_CODES from '../constants/statusCodes.js';
import MESSAGES from '../constants/messages.js';
import env from '../config/env.js';

export const generateTokens = (user) => {
  const accessToken = jwt.sign(
    { id: user._id, role: user.role, username: user.username },
    env.JWT_SECRET,
    { expiresIn: env.JWT_EXPIRES_IN }
  );

  const refreshToken = jwt.sign(
    { id: user._id },
    env.JWT_REFRESH_SECRET,
    { expiresIn: env.JWT_REFRESH_EXPIRES_IN }
  );

  return { accessToken, refreshToken };
};

export const registerUser = async ({ username, email, password }) => {
  // 1. Check duplicate email
  const existingEmail = await User.findOne({ email: email.toLowerCase() });
  if (existingEmail) {
    throw new ApiError(STATUS_CODES.CONFLICT, MESSAGES.ERROR.DUPLICATE_EMAIL);
  }

  // 2. Check duplicate username
  const existingUsername = await User.findOne({ username });
  if (existingUsername) {
    throw new ApiError(STATUS_CODES.CONFLICT, MESSAGES.ERROR.DUPLICATE_USERNAME);
  }

  // 3. Create new user
  const user = new User({
    username,
    email: email.toLowerCase(),
    password,
  });

  // 4. Generate Access & Refresh tokens
  const { accessToken, refreshToken } = generateTokens(user);
  user.refreshToken = refreshToken;
  await user.save();

  return { user, accessToken, refreshToken };
};

export const loginUser = async ({ email, password }) => {
  // 1. Find user by email (explicitly selecting password)
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user) {
    throw new ApiError(STATUS_CODES.UNAUTHORIZED, MESSAGES.ERROR.INVALID_CREDENTIALS);
  }

  // 2. Verify password
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new ApiError(STATUS_CODES.UNAUTHORIZED, MESSAGES.ERROR.INVALID_CREDENTIALS);
  }

  // 3. Generate new tokens & save refresh token
  const { accessToken, refreshToken } = generateTokens(user);
  user.refreshToken = refreshToken;
  await user.save();

  // Strip password from returned user
  const userJson = user.toJSON();

  return { user: userJson, accessToken, refreshToken };
};

export const logoutUser = async (userId) => {
  if (userId) {
    await User.findByIdAndUpdate(userId, { $unset: { refreshToken: 1 } });
  }
};

export const getUserProfile = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(STATUS_CODES.NOT_FOUND, MESSAGES.ERROR.NOT_FOUND);
  }
  return user;
};

export const updateUserProfile = async (userId, { username, avatar }) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(STATUS_CODES.NOT_FOUND, MESSAGES.ERROR.NOT_FOUND);
  }

  // Check username uniqueness if changing
  if (username && username !== user.username) {
    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      throw new ApiError(STATUS_CODES.CONFLICT, MESSAGES.ERROR.DUPLICATE_USERNAME);
    }
    user.username = username;
  }

  if (avatar !== undefined) {
    user.avatar = avatar;
  }

  await user.save();
  return user;
};

export const refreshAuthToken = async (token) => {
  if (!token) {
    throw new ApiError(STATUS_CODES.UNAUTHORIZED, MESSAGES.ERROR.UNAUTHORIZED);
  }

  try {
    const decoded = jwt.verify(token, env.JWT_REFRESH_SECRET);
    const user = await User.findById(decoded.id).select('+refreshToken');

    if (!user || user.refreshToken !== token) {
      throw new ApiError(STATUS_CODES.UNAUTHORIZED, MESSAGES.ERROR.REFRESH_TOKEN_EXPIRED);
    }

    // Generate rotated token pair
    const tokens = generateTokens(user);
    user.refreshToken = tokens.refreshToken;
    await user.save();

    return tokens;
  } catch (error) {
    throw new ApiError(STATUS_CODES.UNAUTHORIZED, MESSAGES.ERROR.REFRESH_TOKEN_EXPIRED);
  }
};

export default {
  registerUser,
  loginUser,
  logoutUser,
  getUserProfile,
  updateUserProfile,
  refreshAuthToken,
};
