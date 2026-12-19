import User from "../models/User.js";
import { getPagination } from "../utils/pagination.js";
import { buildSearchQuery } from "../utils/search.js";
export const findUserById = async (userId) => {
    return await User.findById(userId)
        .populate("roleId", "_id name roleCode priority isSystem");
};
export const findActiveUserById = async (userId) => {
    return await User.findOne({
        _id: userId,
        "audit.isDeleted": false
    }).populate("roleId", "name roleCode priority isSystem");
};
export const findDeletedUserById = async (userId) => {
    return await User.findOne({
        _id: userId,
        "audit.isDeleted": true
    }).populate("roleId", "name roleCode priority isSystem");
};
export const findUserByEmail = async (email) => {
    return await User.findOne({
        email,
        "audit.isDeleted": false
    }).populate("roleId", "name roleCode priority");
};
export const findUserByUsername = async (username) => {
    return await User.findOne({
        username,
        "audit.isDeleted": false
    });
};
export const createUser = async (data) => {
    const user = await User.create(data);
    return {
        id: user.id,
        profilePicture: user.profilePicture,
        username: user.username,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phoneNumber: user.phoneNumber,
        roleId: user.roleId,
        roleCode: user.roleCode,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
    };
};
// ==========================================
// UPDATE USER
// ==========================================
export const updateUser = async (userId, data) => {
    return await User.findByIdAndUpdate(userId, data, {
        returnDocument: "after",
        runValidators: true
    });
};
// ==========================================
// UPDATE PASSWORD
// ==========================================
export const updatePassword = async (userId, hashedPassword) => {
    return await User.findByIdAndUpdate(userId, {
        password: hashedPassword
    }, {
        returnDocument: "after"
    });
};
/// ==========================================
// UPDATE PROFILE PICTURE
// ==========================================
export const updateProfilePicture = async (userId, filePath) => {
    return await User.findByIdAndUpdate(userId, {
        profilePicture: filePath
    }, {
        returnDocument: "after"
    }).select("-password");
};
// ==========================================
// UPDATE USER ROLE
// ==========================================
export const updateUserRole = async (userId, roleId, roleCode, updatedBy) => {
    return await User.findByIdAndUpdate(userId, {
        roleId,
        roleCode,
        "audit.updatedBy": updatedBy
    }, {
        returnDocument: "after"
    }).populate("roleId", "name roleCode priority");
};
export const softDeleteUser = async (userId, deletedBy) => {
    return await User.findByIdAndUpdate(userId, {
        "audit.isDeleted": true,
        "audit.deletedAt": new Date(),
        "audit.deletedBy": deletedBy,
    }, {
        returnDocument: "after",
        runValidators: true,
    });
};
export const getUsers = async (query) => {
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;
    const { skip, limit: pageLimit } = getPagination(page, limit);
    const searchFilter = buildSearchQuery(query.search, [
        "username",
        "email",
        "firstName",
        "lastName"
    ]);
    const filter = {
        "audit.isDeleted": false,
        ...searchFilter
    };
    const users = await User.find(filter)
        .populate("roleId", "name roleCode description priority isSystem")
        .skip(skip)
        .limit(pageLimit);
    const total = await User.countDocuments(filter);
    return {
        users,
        pagination: {
            page,
            limit: pageLimit,
            total,
            totalPages: Math.ceil(total / pageLimit)
        }
    };
};
export const restoreUser = async (userId, updatedBy) => {
    return await User.findByIdAndUpdate(userId, {
        "audit.isDeleted": false,
        "audit.deletedAt": null,
        "audit.deletedBy": null,
        "audit.updatedBy": updatedBy
    }, {
        returnDocument: "after"
    });
};
export const activateUser = async (userId, updatedBy) => {
    return await User.findByIdAndUpdate(userId, {
        "audit.isActive": true,
        "audit.updatedBy": updatedBy
    }, {
        returnDocument: "after"
    });
};
export const deactivateUser = async (userId, updatedBy) => {
    return await User.findByIdAndUpdate(userId, {
        "audit.isActive": false,
        "audit.updatedBy": updatedBy
    }, {
        returnDocument: "after"
    });
};
