/*
  Warnings:

  - Made the column `createdAt` on table `Address` required. This step will fail if there are existing NULL values in that column.
  - Made the column `createdAt` on table `Cart` required. This step will fail if there are existing NULL values in that column.
  - Made the column `createdAt` on table `CartProduct` required. This step will fail if there are existing NULL values in that column.
  - Made the column `content` on table `Product` required. This step will fail if there are existing NULL values in that column.
  - Made the column `createdAt` on table `Product` required. This step will fail if there are existing NULL values in that column.
  - Made the column `stockQuantity` on table `Product` required. This step will fail if there are existing NULL values in that column.
  - Made the column `createdAt` on table `User` required. This step will fail if there are existing NULL values in that column.
  - Made the column `role` on table `User` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Address" ALTER COLUMN "createdAt" SET NOT NULL;

-- AlterTable
ALTER TABLE "Cart" ALTER COLUMN "createdAt" SET NOT NULL;

-- AlterTable
ALTER TABLE "CartProduct" ALTER COLUMN "createdAt" SET NOT NULL;

-- AlterTable
ALTER TABLE "Product" ALTER COLUMN "content" SET NOT NULL,
ALTER COLUMN "createdAt" SET NOT NULL,
ALTER COLUMN "stockQuantity" SET NOT NULL;

-- AlterTable
ALTER TABLE "User" ALTER COLUMN "createdAt" SET NOT NULL,
ALTER COLUMN "role" SET NOT NULL;
