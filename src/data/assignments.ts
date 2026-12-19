export type AssignmentStatus =
  | "Belum Dikerjakan"
  | "Sedang Dikerjakan"
  | "Selesai";

export type Assignment = {
  id: number;
  title: string;
  stage: string;
  stageName: string;
  group: string;
  farmer: string;
  land: string;
  area: string;
  location: string;
  status: AssignmentStatus;
  activities: {
    id: number;
    name: string;
    description: string;
    unit: string;
    target: number;
    completed: number;
  }[];
};

export const assignments: Assignment[] = [
  {
    id: 1,
    title: "Persiapan Lahan",
    stage: "P-0",
    stageName: "Persiapan Lahan",
    group: "Kelompok Tani Maju Bersama",
    farmer: "Ahmad",
    land: "Bidang 001",
    area: "2,00 Ha",
    location: "Desa Sukamaju",
    status: "Belum Dikerjakan",
    activities: [
      {
        id: 1,
        name: "Pemasangan Patok Batas",
        description: "Pemasangan patok sebagai penanda batas lahan.",
        unit: "Titik",
        target: 20,
        completed: 0,
      },
      {
        id: 2,
        name: "Tiang Pancang Rumpuk",
        description: "Pemasangan tiang pancang untuk kegiatan rumpuk.",
        unit: "Unit",
        target: 10,
        completed: 0,
      },
      {
        id: 3,
        name: "Pengadaan Bibit",
        description: "Pengadaan bibit kelapa sawit sesuai ketentuan.",
        unit: "Batang",
        target: 280,
        completed: 0,
      },
    ],
  },
  {
    id: 2,
    title: "Persiapan Lahan",
    stage: "P-0",
    stageName: "Persiapan Lahan",
    group: "Kelompok Tani Harapan Jaya",
    farmer: "Budi Santoso",
    land: "Bidang 002",
    area: "1,50 Ha",
    location: "Desa Sumber Rezeki",
    status: "Sedang Dikerjakan",
    activities: [
      {
        id: 1,
        name: "Pembersihan Lahan",
        description: "Pembersihan area lahan sesuai rencana kegiatan.",
        unit: "Ha",
        target: 1.5,
        completed: 0.5,
      },
    ],
  },
  {
    id: 3,
    title: "Persiapan Lahan",
    stage: "P-0",
    stageName: "Persiapan Lahan",
    group: "Kelompok Tani Tunas Baru",
    farmer: "Slamet",
    land: "Bidang 003",
    area: "2,50 Ha",
    location: "Desa Makmur",
    status: "Selesai",
    activities: [
      {
        id: 1,
        name: "Pengadaan Bibit",
        description: "Pengadaan bibit kelapa sawit sesuai ketentuan.",
        unit: "Batang",
        target: 350,
        completed: 350,
      },
    ],
  },
];
