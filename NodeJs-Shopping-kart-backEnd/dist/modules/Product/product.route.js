"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.productRouter = void 0;
const express_1 = __importDefault(require("express"));
const product_controller_1 = require("./product.controller");
exports.productRouter = express_1.default.Router();
exports.productRouter.get('/getAll', product_controller_1.productController.getAll);
exports.productRouter.get('/getById/:id', product_controller_1.productController.getById);
exports.productRouter.post('/save', product_controller_1.productController.save);
exports.productRouter.delete('/delete/:id', product_controller_1.productController.delete);
exports.productRouter.put('/update/:id', product_controller_1.productController.update);
exports.productRouter.get('/search', product_controller_1.productController.search);
