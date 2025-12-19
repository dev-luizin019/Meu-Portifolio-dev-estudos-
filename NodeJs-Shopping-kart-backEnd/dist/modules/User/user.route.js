"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRouter = void 0;
const express_1 = __importDefault(require("express"));
const user_controller_1 = require("./user.controller");
const logMidleware_1 = require("../../midlewares/logMidleware");
exports.userRouter = express_1.default.Router();
exports.userRouter.get('/getById', (0, logMidleware_1.logMidleware)("GET", 'User'), user_controller_1.userController.getById);
exports.userRouter.post('/save', (0, logMidleware_1.logMidleware)("CREATE", 'User'), user_controller_1.userController.save);
exports.userRouter.put('/update', (0, logMidleware_1.logMidleware)("UPDATE", "User"), user_controller_1.userController.update);
exports.userRouter.delete('/delete', (0, logMidleware_1.logMidleware)("DELETE", "User"), user_controller_1.userController.delete);
exports.userRouter.post('/login', (0, logMidleware_1.logMidleware)("LOGIN", "User"), user_controller_1.userController.login);
exports.userRouter.get('/logout', (0, logMidleware_1.logMidleware)("LOGOUT", "User"), user_controller_1.userController.logout);
// autenticação JWT (revisar)
// senhas bcrypt
// registro de imagens (aprender)
// busca por tags search (revisar)
//por fim criar front-end funcional 
