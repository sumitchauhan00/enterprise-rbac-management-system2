import crypto from "crypto";
import refreshTokenRepository from "../repositories/refreshToken.repository.js";
import { throwAppError } from "../utils/throwError.js";
class RefreshTokenService {
    // ==========================================
    // CREATE REFRESH TOKEN
    // ==========================================
    async createRefreshToken(userId) {
        const expiresIn = process.env.REFRESH_TOKEN_EXPIRES_IN || "7d";
        // ==========================================
        // GENERATE TOKEN
        // ==========================================
        const token = crypto.randomBytes(64).toString("hex");
        // ==========================================
        // CALCULATE EXPIRY
        // ==========================================
        const expiresAt = new Date();
        if (expiresIn.endsWith("d")) {
            const days = parseInt(expiresIn.replace("d", ""));
            expiresAt.setDate(expiresAt.getDate() + days);
        }
        else if (expiresIn.endsWith("h")) {
            const hours = parseInt(expiresIn.replace("h", ""));
            expiresAt.setHours(expiresAt.getHours() + hours);
        }
        // ==========================================
        // SAVE TOKEN
        // ==========================================
        return await refreshTokenRepository.create({
            userId,
            token,
            expiresAt,
            audit: {
                isDeleted: false,
                isActive: true,
                createdBy: userId
            }
        });
    }
    // ==========================================
    // VERIFY REFRESH TOKEN
    // ==========================================
    async verifyRefreshToken(token) {
        const refreshToken = await refreshTokenRepository.findActiveToken(token);
        // ==========================================
        // TOKEN NOT FOUND
        // ==========================================
        if (!refreshToken) {
            throwAppError("INVALID_REFRESH_TOKEN");
        }
        // ==========================================
        // TOKEN EXPIRED
        // ==========================================
        if (refreshToken.expiresAt <
            new Date()) {
            throwAppError("REFRESH_TOKEN_EXPIRED");
        }
        return refreshToken;
    }
    // ==========================================
    // REVOKE REFRESH TOKEN
    // ==========================================
    async revokeRefreshToken(token, userId) {
        const refreshToken = await refreshTokenRepository.findActiveToken(token);
        if (!refreshToken) {
            throwAppError("INVALID_REFRESH_TOKEN");
        }
        return await refreshTokenRepository.revokeToken(token, userId);
    }
    // ==========================================
    // REVOKE ALL USER TOKENS
    // ==========================================
    async revokeAllRefreshTokens(userId) {
        return await refreshTokenRepository
            .revokeAllUserTokens(userId);
    }
}
export default new RefreshTokenService();
