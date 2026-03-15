/*
  Warnings:

  - You are about to drop the column `summary` on the `Session` table. All the data in the column will be lost.
  - Added the required column `mentorId` to the `Session` table without a default value. This is not possible if the table is not empty.
  - Added the required column `parentId` to the `Session` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "SessionStatus" AS ENUM ('PENDING', 'CONFIRMED', 'CANCELLED');

-- AlterTable
ALTER TABLE "Session" DROP COLUMN "summary",
ADD COLUMN     "mentorId" TEXT NOT NULL,
ADD COLUMN     "parentId" TEXT NOT NULL,
ADD COLUMN     "status" "SessionStatus" NOT NULL DEFAULT 'PENDING';
