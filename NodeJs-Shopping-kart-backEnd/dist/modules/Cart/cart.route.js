"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cartRouter = void 0;
const express_1 = __importDefault(require("express"));
const cart_controller_1 = require("./cart.controller");
exports.cartRouter = express_1.default.Router();
exports.cartRouter.post('/addCartItem/:id', cart_controller_1.cartController.addCartItem);
exports.cartRouter.get('/viewCart', cart_controller_1.cartController.getCart);
exports.cartRouter.delete('/removeCartItem/:id', cart_controller_1.cartController.removeCartItem);
