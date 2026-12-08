-- CreateTable
CREATE TABLE "Pengeluaran" (
    "id" SERIAL NOT NULL,
    "keperluan" TEXT NOT NULL,
    "jumlah" INTEGER NOT NULL,
    "tanggal" TEXT NOT NULL,
    "kategori" TEXT NOT NULL,
    "isPenting" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Pengeluaran_pkey" PRIMARY KEY ("id")
);
