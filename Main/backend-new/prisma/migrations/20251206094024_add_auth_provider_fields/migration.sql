-- AlterTable
ALTER TABLE "SystemUser" ADD COLUMN     "authIdentities" JSONB,
ADD COLUMN     "authProvider" TEXT NOT NULL DEFAULT 'email_password';

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "authIdentities" JSONB,
ADD COLUMN     "authProvider" TEXT NOT NULL DEFAULT 'email_password';
