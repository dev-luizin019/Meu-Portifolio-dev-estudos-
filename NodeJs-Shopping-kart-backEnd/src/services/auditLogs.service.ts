import { Prisma } from "@prisma/client";
import { prisma } from "../database";
import { HttpError } from "../errors/HttpError";

type PrismaModle = keyof typeof prisma;

interface logData {
  action: string;
  tableName: string;
  userId: string;
  createdAt: string;
  newValue: any;
  oldvalue: any;
  ip: string | null;
  endPoit: string;
  userAgent: string;
}

export class Log {
  static async write(
    action: string,
    tableName: string,
    userId: number | null,
    ip: string | "",
    endPoit: string,
    userAgent: string
  ) {
    try {
      const newValue = "";
      const oldvalue = "";
      await prisma.auditLog.create({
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
    } catch (error) {
      throw new HttpError(400, "Log write, ERROR!!" + error);
    }
  }
}
