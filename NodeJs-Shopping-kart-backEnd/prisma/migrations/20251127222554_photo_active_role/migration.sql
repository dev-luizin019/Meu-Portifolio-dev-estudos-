-- CreateEnum
CREATE TYPE "role" AS ENUM ('ADMIN', 'USER');

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "image" TEXT,
ADD COLUMN     "isActive" BOOLEAN;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "role" "role";
