import { Response, Request, NextFunction } from "express";
import { Log } from "../services/auditLogs.service";

export function logMidleware(
  action: string,
  tableName: string
) {
return async (
  req: Request,
  res: Response,
  next: NextFunction) => 
{  const userId = req?.user?.id || null;
  const ip = req?.ip || "";
  const endPoit = req?.originalUrl || '';
  const userAgent = req?.headers["user-agent"] || "";

  await Log.write(
      action,
      tableName,
      userId,
      ip,
      endPoit,
      userAgent
    );
    next()}
}
