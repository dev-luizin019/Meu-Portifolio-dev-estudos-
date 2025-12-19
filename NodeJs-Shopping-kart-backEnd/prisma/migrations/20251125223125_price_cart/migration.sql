/*
  Warnings:

  - Added the required column `price` to the `CartProduct` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Cart" ALTER COLUMN "totalValue" DROP NOT NULL,
ALTER COLUMN "totalValue" DROP DEFAULT;

-- AlterTable
ALTER TABLE "CartProduct" ADD COLUMN     "price" DECIMAL(65,30) NOT NULL;
