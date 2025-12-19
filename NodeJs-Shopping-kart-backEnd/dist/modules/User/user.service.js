"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userService = void 0;
const HttpError_1 = require("../../errors/HttpError");
const user_model_1 = require("./user.model");
exports.userService = {
    save: async (data) => {
        try {
            const checkEmail = await user_model_1.User.checkEmail(data.email);
            if (checkEmail) {
                throw new HttpError_1.HttpError(400, "Email ja cadastrado!");
            }
            const user = new user_model_1.User(data);
            const newUser = await user.save();
            console.log(user, data, newUser);
            return newUser;
        }
        catch (error) {
            console.log(error);
            throw new HttpError_1.HttpError(500, "Erro de servidor!");
        }
    },
    getById: async () => { },
    delete: async () => { },
    update: async () => { },
    login: async () => { },
    logout: async () => { },
    welcome: async () => { },
};
