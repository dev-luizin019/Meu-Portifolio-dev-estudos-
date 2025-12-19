"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userController = void 0;
const HttpError_1 = require("../../errors/HttpError");
const user_service_1 = require("./user.service");
const user_dto_1 = require("../../DTOs/user.dto");
const user_schema_1 = require("../../schemas/user.schema");
exports.userController = {
    save: async (req, res) => {
        try {
            const schemaValidate = user_schema_1.userSchema.safeParse(req.body);
            if (!schemaValidate.success) {
                throw new HttpError_1.HttpError(422, schemaValidate.error.issues[0].message);
            }
            const user = new user_dto_1.iUserData(req.body);
            const newUser = await user_service_1.userService.save(user);
            return res.status(201).json({ mesage: newUser });
        }
        catch (error) {
            console.log(error);
            return new HttpError_1.HttpError(500, `${error}`);
        }
    },
    getAll: async (req, res) => { },
    getById: async (req, res) => { },
    update: async (req, res) => { },
    delete: async (req, res) => { },
    login: async (req, res) => { },
    logout: async (req, res) => { },
    welcome: async (req, res) => { },
};
