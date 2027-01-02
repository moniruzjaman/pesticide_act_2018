-- Authentication and durable learning progress (additive migration).
ALTER TABLE "User" ADD COLUMN "passwordHash" TEXT;

CREATE TABLE "LearningProgress" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "data" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "LearningProgress_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "LearningProgress_userId_key_key" ON "LearningProgress"("userId", "key");
CREATE INDEX "LearningProgress_userId_updatedAt_idx" ON "LearningProgress"("userId", "updatedAt");

ALTER TABLE "LearningProgress" ADD CONSTRAINT "LearningProgress_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
