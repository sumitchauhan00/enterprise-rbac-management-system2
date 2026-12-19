import ApiResponse from "../utils/ApiResponse.js";
import HTTP_STATUS from "../enums/httpStatus.enum.js";
import RESPONSE_MESSAGE from "../enums/responseMessage.js";
import { getMessage } from "../utils/translation.js";
class BaseController {
    service;
    constructor(service) {
        this.service = service;
    }
    // ==========================================
    // CREATE
    // ==========================================
    create = async (req, res, next) => {
        try {
            const userId = req.user.id;
            const data = await this.service.create(req.body, req.files, userId);
            return res
                .status(HTTP_STATUS.CREATED)
                .json(new ApiResponse(HTTP_STATUS.CREATED, getMessage(RESPONSE_MESSAGE.COMMON.CREATED, req), data));
        }
        catch (error) {
            next(error);
        }
    };
    // ==========================================
    // GET ALL
    // ==========================================
    getAll = async (req, res, next) => {
        try {
            const data = await this.service.getAll(req.query);
            return res
                .status(HTTP_STATUS.OK)
                .json(new ApiResponse(HTTP_STATUS.OK, getMessage(RESPONSE_MESSAGE.COMMON.FETCHED_ALL, req), data));
        }
        catch (error) {
            next(error);
        }
    };
    // ==========================================
    // GET BY ID
    // ==========================================
    getById = async (req, res, next) => {
        try {
            const data = await this.service.getById(req.params.id);
            return res
                .status(HTTP_STATUS.OK)
                .json(new ApiResponse(HTTP_STATUS.OK, getMessage(RESPONSE_MESSAGE.COMMON.FETCHED, req), data));
        }
        catch (error) {
            next(error);
        }
    };
    // ==========================================
    // UPDATE
    // ==========================================
    update = async (req, res, next) => {
        try {
            const userId = req.user.id;
            const data = await this.service.update(req.params.id, req.body, req.files, userId);
            return res
                .status(HTTP_STATUS.OK)
                .json(new ApiResponse(HTTP_STATUS.OK, getMessage(RESPONSE_MESSAGE.COMMON.UPDATED, req), data));
        }
        catch (error) {
            next(error);
        }
    };
    // ==========================================
    // DELETE
    // ==========================================
    delete = async (req, res, next) => {
        try {
            const userId = req.user.id;
            await this.service.delete(req.params.id, userId);
            return res
                .status(HTTP_STATUS.OK)
                .json(new ApiResponse(HTTP_STATUS.OK, getMessage(RESPONSE_MESSAGE.COMMON.DELETED, req)));
        }
        catch (error) {
            next(error);
        }
    };
}
export default BaseController;
