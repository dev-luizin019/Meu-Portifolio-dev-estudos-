"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Log = void 0;
const database_1 = require("../database");
const HttpError_1 = require("../errors/HttpError");
class Log {
    static async write(action, tableName, userId, ip, endPoit, userAgent) {
        try {
            const newValue = "";
            const oldvalue = "";
            await database_1.prisma.auditLog.create({
                data: {
                    action,
                    tableName,
                    userId,
                    newValue,
                    oldvalue,
                    ip,
                    endPoit,
                    userAgent,
                },
            });
        }
        catch (error) {
            throw new HttpError_1.HttpError(400, "Log write, ERROR!!" + error);
        }
    }
}
exports.Log = Log;
