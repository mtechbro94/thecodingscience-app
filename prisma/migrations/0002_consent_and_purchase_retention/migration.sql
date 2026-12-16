-- Verifiable parental consent (email confirmation)
ALTER TABLE "Parent" ADD COLUMN "emailVerifiedAt" TIMESTAMP(3);
-- Accounts created before this change are grandfathered in, so the
-- unconfirmed-account cleanup never removes them.
UPDATE "Parent" SET "emailVerifiedAt" = "createdAt";

CREATE TABLE "EmailVerificationToken" (
    "id" TEXT NOT NULL,
    "parentId" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "usedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "EmailVerificationToken_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "EmailVerificationToken_tokenHash_key" ON "EmailVerificationToken"("tokenHash");
CREATE INDEX "EmailVerificationToken_parentId_idx" ON "EmailVerificationToken"("parentId");
ALTER TABLE "EmailVerificationToken" ADD CONSTRAINT "EmailVerificationToken_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "Parent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Keep purchase records (anonymised) when an account is deleted
ALTER TABLE "Purchase" DROP CONSTRAINT "Purchase_parentId_fkey";
ALTER TABLE "Purchase" ALTER COLUMN "parentId" DROP NOT NULL;
ALTER TABLE "Purchase" ADD CONSTRAINT "Purchase_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "Parent"("id") ON DELETE SET NULL ON UPDATE CASCADE;
