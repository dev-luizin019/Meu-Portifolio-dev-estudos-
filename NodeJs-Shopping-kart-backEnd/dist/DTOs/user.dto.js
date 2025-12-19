"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.iUserData = void 0;
const HttpError_1 = require("../errors/HttpError");
class iUserData {
    name;
    email;
    password;
    age;
    status;
    street;
    neighbor;
    number;
    phone;
    constructor(input) {
        this.name = this.cleanString(input.name);
        this.email = this.obrigatory(input.email, "email");
        this.password = this.obrigatory(input.password, "password");
        this.age = this.cleanNumber(input.age);
        this.status = this.cleanString(input.status);
        this.street = this.cleanString(input.street);
        this.neighbor = this.cleanString(input.neighbor);
        this.number = this.cleanString(input.number);
        this.phone = this.phoneValidate(input.phone);
    }
    cleanString(value) {
        if (typeof value !== "string") {
            return "";
        }
        const trimed = value.trim();
        if (trimed.length === 0) {
            return "";
        }
        return trimed;
    }
    cleanNumber(value) {
        if (value === undefined || value === null) {
            return 0;
        }
        if (typeof value === "string" && value.trim().length === 0) {
            return 0;
        }
        if (isNaN(value)) {
            return 0;
        }
        return Number(value);
    }
    obrigatory(value, name) {
        if (value === undefined || value === null) {
            throw new HttpError_1.HttpError(400, `Campo ${name} obrigatório!`);
        }
        const trimed = value.trim();
        if (trimed.length === 0) {
            throw new HttpError_1.HttpError(400, `Campo ${name} obrigatório!`);
        }
        if (name === "email") {
            if (!/[a-zA-z0-9]@[a-zA-Z]+\.com$/.test(value)) {
                throw new HttpError_1.HttpError(400, `Email deve respeitar esse formato ****@****.com`);
            }
        }
        return trimed;
    }
    phoneValidate(value) {
        const trimed = value.trim();
        if (!/\+\d{2}\s\d{2}\s\d{5}\s\d{4}/.test(value)) {
            throw new HttpError_1.HttpError(400, `Campo phone deve estar no formato +xx xx xxxxx xxxx!`);
        }
        if (trimed.length === 0) {
            throw new HttpError_1.HttpError(400, `Campo phone é  obrigatório!`);
        }
        return trimed;
    }
}
exports.iUserData = iUserData;
