# Changelog

## Unreleased

- Migrate project to TypeScript (strict mode) and fix compile errors.
- Fixes and improvements:
  - Typed utility helpers: `src/utils/bcrypt.ts`, `src/utils/cloudinary.ts`, `src/utils/helper.ts`, `src/utils/upload.ts`.
  - Fixed multer fileFilter typing and upload middleware: `src/middlewares/upload.middleware.ts`.
  - Added missing error keys and strict typing to `src/utils/throwError.ts`.
  - Improved OTP repository typings to enable null-safety: `src/repositories/otp.repository.ts`.
  - Fixed OTP nullability handling in `src/services/auth.service.ts`.
  - Improved startup robustness: `src/server.ts` now uses dynamic imports, global error handlers, and better logging.
  - Updated `package.json` `dev` script to run Node with `ts-node/esm` loader via `nodemon` for Windows.

- Verified:
  - `npm run build` completes with no TypeScript errors.
  - Dev server runs: MongoDB connection and SMTP readiness observed.

---

## Notes

- Recommended next step: commit the changes and push to your repository.

