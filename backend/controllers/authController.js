import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import STATUS_CODES from '../constants/statusCodes.js';
import MESSAGES from '../constants/messages.js';
import { getRefreshTokenCookieOptions } from '../config/jwt.js';
import authService from '../services/authService.js';

export const register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;
  const { user, accessToken, refreshToken } = await authService.registerUser({
    username,
    email,
    password,
  });

  // Set Refresh Token in HTTP-only cookie
  res.cookie('refreshToken', refreshToken, getRefreshTokenCookieOptions());

  return ApiResponse.send(
    res,
    STATUS_CODES.CREATED,
    { user, accessToken },
    MESSAGES.SUCCESS.REGISTER_SUCCESS
  );
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const { user, accessToken, refreshToken } = await authService.loginUser({
    email,
    password,
  });

  // Set Refresh Token in HTTP-only cookie
  res.cookie('refreshToken', refreshToken, getRefreshTokenCookieOptions());

  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    { user, accessToken },
    MESSAGES.SUCCESS.LOGIN_SUCCESS
  );
});

export const logout = asyncHandler(async (req, res) => {
  const userId = req.user ? req.user._id : null;
  await authService.logoutUser(userId);

  // Clear HTTP-only cookie
  res.clearCookie('refreshToken', getRefreshTokenCookieOptions());

  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    null,
    MESSAGES.SUCCESS.LOGOUT_SUCCESS
  );
});

export const getProfile = asyncHandler(async (req, res) => {
  const user = await authService.getUserProfile(req.user._id);

  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    user,
    MESSAGES.SUCCESS.PROFILE_FETCH_SUCCESS
  );
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { username, avatar } = req.body;
  const updatedUser = await authService.updateUserProfile(req.user._id, {
    username,
    avatar,
  });

  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    updatedUser,
    MESSAGES.SUCCESS.PROFILE_UPDATE_SUCCESS
  );
});

export const refreshToken = asyncHandler(async (req, res) => {
  const token = req.cookies.refreshToken || req.body.refreshToken;
  const tokens = await authService.refreshAuthToken(token);

  // Set rotated Refresh Token in HTTP-only cookie
  res.cookie('refreshToken', tokens.refreshToken, getRefreshTokenCookieOptions());

  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    { accessToken: tokens.accessToken },
    MESSAGES.SUCCESS.TOKEN_REFRESH_SUCCESS
  );
});

export default {
  register,
  login,
  logout,
  getProfile,
  updateProfile,
  refreshToken,
};
