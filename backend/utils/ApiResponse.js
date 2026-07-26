export class ApiResponse {
  constructor(statusCode, data, message = 'Operation completed successfully') {
    this.statusCode = statusCode;
    this.success = statusCode < 400;
    this.message = message;
    this.data = data;
  }

  static send(res, statusCode, data, message) {
    const response = new ApiResponse(statusCode, data, message);
    return res.status(statusCode).json({
      success: response.success,
      message: response.message,
      data: response.data,
    });
  }
}

export default ApiResponse;
