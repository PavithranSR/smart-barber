-- CreateTable
CREATE TABLE "EventBooking" (
    "id" SERIAL NOT NULL,
    "customer" TEXT NOT NULL,
    "package" TEXT NOT NULL,
    "packagePrice" INTEGER NOT NULL,
    "menCount" INTEGER NOT NULL,
    "womenCount" INTEGER NOT NULL,
    "kidsCount" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "status" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "EventBooking_pkey" PRIMARY KEY ("id")
);
