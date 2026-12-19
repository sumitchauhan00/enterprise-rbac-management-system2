import BaseRepository from "./BaseRepository.js";
import refreshTokenModel from "../models/refreshToken.model.js";
class RefreshTokenRepository extends BaseRepository {
    constructor() {
        super(refreshTokenModel);
    }
    // ==========================================
    // FIND ACTIVE TOKEN
    // ==========================================
    async findActiveToken(token) {
        return await this.model.findOne({
            token,
            "audit.isDeleted": false,
            "audit.isActive": true
        });
    }
    // ==========================================
    // FIND ALL ACTIVE TOKENS OF USER
    // ==========================================
    async findByUserId(userId) {
        return await this.model.find({
            userId,
            "audit.isDeleted": false,
            "audit.isActive": true
        });
    }
    // ==========================================
    // REVOKE TOKEN
    // ==========================================
    async revokeToken(token, userId) {
        return await this.model.findOneAndUpdate({
            token,
            userId,
            "audit.isDeleted": false,
            "audit.isActive": true
        }, {
            "audit.isActive": false,
            "audit.isDeleted": true,
            "audit.deletedAt": new Date(),
            "audit.deletedBy": userId
        }, {
            new: true
        });
    }
    // ==========================================
    // REVOKE ALL USER TOKENS
    // ==========================================
    async revokeAllUserTokens(userId) {
        return await this.model.updateMany({
            userId,
            "audit.isDeleted": false,
            "audit.isActive": true
        }, {
            "audit.isActive": false,
            "audit.isDeleted": true,
            "audit.deletedAt": new Date(),
            "audit.deletedBy": userId
        });
    }
}
export default new RefreshTokenRepository();
