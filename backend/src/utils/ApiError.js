class ApiError extends Error {
    statusCode;
    success;
    errors;
    constructor(statusCode, message, errors = null) {
        super(message);
        this.statusCode = statusCode;
        this.success = false;
        this.errors = errors;
    }
}
export default ApiError;
