-- DropForeignKey
ALTER TABLE "public"."Product" DROP CONSTRAINT "Product_typeId_fkey";

-- AlterTable
ALTER TABLE "Address" ALTER COLUMN "street" SET DEFAULT '',
ALTER COLUMN "neighbor" SET DEFAULT '',
ALTER COLUMN "number" SET DEFAULT '';

-- AlterTable
ALTER TABLE "CartProduct" ALTER COLUMN "quantity" DROP NOT NULL,
ALTER COLUMN "quantity" SET DEFAULT 1;

-- AlterTable
ALTER TABLE "Product" ALTER COLUMN "title" SET DEFAULT '',
ALTER COLUMN "typeId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Type" ALTER COLUMN "name" SET DEFAULT '';

-- AddForeignKey
ALTER TABLE "Product" ADD CONSTRAINT "Product_typeId_fkey" FOREIGN KEY ("typeId") REFERENCES "Type"("id") ON DELETE SET NULL ON UPDATE CASCADE;
