"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorMidleware = errorMidleware;
const HttpError_1 = require("../errors/HttpError");
function errorMidleware(error, req, res, next) {
    if (error) {
        if (error instanceof HttpError_1.HttpError) {
            res.status(error.status).json({ mesage: error.message });
            console.log(error);
        }
        else {
            res.status(400).json({ mesage: error.message });
            console.log(error);
        }
    }
    else {
        next();
    }
}
