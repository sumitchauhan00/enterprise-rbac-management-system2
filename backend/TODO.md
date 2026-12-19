# TODO - Make All Messages Dynamic Using responseMessage.js

## Step 1: ✅ Update `responseMessage.js`
- [x] Add `USER.USERNAME_ALREADY_EXISTS`
- [x] Add `USER.ALREADY_DELETED`
- [x] Add `COMMON.NO_CHANGES`
- [x] Add `COMMON.HEALTH_CHECK`

## Step 2: ✅ Update `throwError.js`
- [x] Add `FILE_TOO_LARGE` → `RESPONSE_MESSAGE.FILE.TOO_LARGE`
- [x] Add `INVALID_FILE_TYPE` → `RESPONSE_MESSAGE.FILE.INVALID_TYPE`
- [x] Add `USER_ALREADY_DELETED` → `RESPONSE_MESSAGE.USER.ALREADY_DELETED`
- [x] Add `NO_CHANGES_DETECTED` → `RESPONSE_MESSAGE.COMMON.NO_CHANGES`

## Step 3: ✅ Update `services/user.service.js`
- [x] Replace `new ApiError(HTTP_STATUS.NOT_FOUND, "User not found")` → `throwAppError("USER_NOT_FOUND")`
- [x] Replace `new ApiError(HTTP_STATUS.NOT_MODIFIED,"INSERT DIFFRENT DATA")` → `throwAppError("NO_CHANGES_DETECTED")`
- [x] Replace `new ApiError(HTTP_STATUS.BAD_REQUEST,"User already deleted")` → `throwAppError("USER_ALREADY_DELETED")`
- [x] Replace `new ApiError(HTTP_STATUS.BAD_REQUEST, "Please upload an image file!")` → `throwAppError("FILE_REQUIRED")`
- [x] Removed unused imports (`ApiError`, `HTTP_STATUS`)

## Step 4: ✅ Update `services/auth.service.js`
- [x] Import `RESPONSE_MESSAGE` from responseMessage
- [x] Replace `"OTP sent successfully"` → `RESPONSE_MESSAGE.OTP.SENT`
- [x] Replace `"OTP verified successfully"` → `RESPONSE_MESSAGE.OTP.VERIFIED`
- [x] Replace `"Password reset successfully"` → `RESPONSE_MESSAGE.AUTH.PASSWORD_RESET_SUCCESS`

## Step 5: ✅ Update `app.js`
- [x] Import `RESPONSE_MESSAGE`
- [x] Replace `"Server is running"` → `RESPONSE_MESSAGE.COMMON.HEALTH_CHECK`

## Step 6: ✅ Verify `middlewares/upload.middleware.js`
- [x] Already using `throwAppError("INVALID_FILE_TYPE")` and `throwAppError("FILE_TOO_LARGE")` — error keys now exist in throwError.js

