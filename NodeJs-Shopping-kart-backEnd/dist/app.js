"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const errorMidlewares_1 = require("./midlewares/errorMidlewares");
const user_route_1 = require("./modules/User/user.route");
const dotenv_1 = __importDefault(require("dotenv"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use("/user", user_route_1.userRouter);
app.use(errorMidlewares_1.errorMidleware);
dotenv_1.default.config();
const port = process.env.PORT || 8080;
app.listen(port, () => {
    console.clear();
    console.log("Servidor rodando em http://localhost/" + port);
});
