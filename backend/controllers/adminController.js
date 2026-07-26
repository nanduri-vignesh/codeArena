/**
 * Production Admin Controller — Thin layer delegating to adminService
 */
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import STATUS_CODES from '../constants/statusCodes.js';
import adminService from '../services/adminService.js';

export const getAdminDashboard = asyncHandler(async (req, res) => {
  const dashboard = await adminService.getDashboard();
  return ApiResponse.send(res, STATUS_CODES.OK, dashboard, 'Admin dashboard retrieved successfully');
});

export const getAdminUsers = asyncHandler(async (req, res) => {
  const result = await adminService.getUsers(req.query);
  return ApiResponse.send(res, STATUS_CODES.OK, result, 'Users retrieved successfully');
});

export const getAdminBattles = asyncHandler(async (req, res) => {
  const result = await adminService.getBattles(req.query);
  return ApiResponse.send(res, STATUS_CODES.OK, result, 'Battles retrieved successfully');
});

export const getAdminSystem = asyncHandler(async (req, res) => {
  const system = await adminService.getSystemOverview();
  return ApiResponse.send(res, STATUS_CODES.OK, system, 'System overview retrieved successfully');
});

export const banUser = asyncHandler(async (req, res) => {
  const user = await adminService.banUser(req.params.id, req.user._id, req.ip);
  return ApiResponse.send(res, STATUS_CODES.OK, user, 'User banned successfully');
});

export const unbanUser = asyncHandler(async (req, res) => {
  const user = await adminService.unbanUser(req.params.id, req.user._id, req.ip);
  return ApiResponse.send(res, STATUS_CODES.OK, user, 'User unbanned successfully');
});

export const resetUserProgress = asyncHandler(async (req, res) => {
  const user = await adminService.resetUserProgress(req.params.id, req.user._id, req.ip);
  return ApiResponse.send(res, STATUS_CODES.OK, user, 'User progress reset successfully');
});

export const promoteUser = asyncHandler(async (req, res) => {
  const user = await adminService.promoteUser(req.params.id, req.user._id, req.ip);
  return ApiResponse.send(res, STATUS_CODES.OK, user, 'User promoted to admin successfully');
});

export const demoteUser = asyncHandler(async (req, res) => {
  const user = await adminService.demoteUser(req.params.id, req.user._id, req.ip);
  return ApiResponse.send(res, STATUS_CODES.OK, user, 'User demoted successfully');
});

export const terminateMatch = asyncHandler(async (req, res) => {
  const match = await adminService.terminateMatch(req.params.matchId, req.user._id, req.ip);
  return ApiResponse.send(res, STATUS_CODES.OK, match, 'Match terminated successfully');
});

export const getAdminLogs = asyncHandler(async (req, res) => {
  const result = await adminService.getAdminLogs(req.query);
  return ApiResponse.send(res, STATUS_CODES.OK, result, 'Admin logs retrieved successfully');
});

export default {
  getAdminDashboard,
  getAdminUsers,
  getAdminBattles,
  getAdminSystem,
  banUser,
  unbanUser,
  resetUserProgress,
  promoteUser,
  demoteUser,
  terminateMatch,
  getAdminLogs,
};
