"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logMidleware = logMidleware;
const auditLogs_service_1 = require("../services/auditLogs.service");
function logMidleware(action, tableName) {
    return async (req, res, next) => {
        const userId = req?.user?.id || null;
        const ip = req?.ip || "";
        const endPoit = req?.originalUrl || '';
        const userAgent = req?.headers["user-agent"] || "";
        await auditLogs_service_1.Log.write(action, tableName, userId, ip, endPoit, userAgent);
        next();
    };
}
