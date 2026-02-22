// resources/js/Pages/Petugas/ValidasiPeminjaman/Index.tsx
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { formatDate } from "@/utils/getFormatDate";
import { Head, Link } from "@inertiajs/react";
import {
    FaClipboardCheck,
    FaSearch,
    FaBook,
    FaUser,
    FaClock,
} from "react-icons/fa";

type dataPeminjaman = {
    id: number;
    nama: string;
    kelas: string;
    jurusan: string;
    judul: string;
    penulis: string;
    tanggal_peminjaman: string;
    jumlah: number;
    cover: string;
};

type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: Array<{ url: string | null; label: string; active: boolean }>;
    url: string | null;
    label: string;
    active: boolean;
};

type PageProps = {
    peminjaman: Paginated<dataPeminjaman>;
};
export default function IndexValidasiPeminjaman({ peminjaman }: PageProps) {
    // Dummy data: permintaan menunggu validasi
    // const pendingdatauests = [
    //     {
    //         id: 101,
    //         studentName: "Aji Pamungkas",
    //         studentClass: "11 PPLG 2",
    //         bookTitle: "Clean Code",
    //         bookAuthor: "Robert C. Martin",
    //         requestedAt: "2025-12-27 10:30",
    //         quantity: 1,
    //     },
    //     {
    //         id: 102,
    //         studentName: "Mulyono",
    //         studentClass: "11 PPLG 1",
    //         bookTitle: "Laskar Pelangi",
    //         bookAuthor: "Andrea Hirata",
    //         requestedAt: "2025-12-27 09:15",
    //         quantity: 1,
    //     },
    //     {
    //         id: 103,
    //         studentName: "Rina Sari",
    //         studentClass: "11 RPL 3",
    //         bookTitle: "Atomic Habits",
    //         bookAuthor: "James Clear",
    //         requestedAt: "2025-12-26 14:20",
    //         quantity: 2,
    //     },
    // ];
    console.log(peminjaman);

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Validasi Peminjaman
                </h2>
            }
        >
            <Head title="Validasi Peminjaman" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div
                    className="mb-6 rounded-2xl p-6 shadow-md flex justify-between items-center"
                    style={{
                        background: "linear-gradient(90deg, #002A8C, #4C0182)",
                    }}
                >
                    <div className="flex items-center space-x-3 text-white">
                        <FaClipboardCheck className="text-2xl" />
                        <h1 className="text-xl font-bold md:text-2xl">
                            Validasi Data Peminjaman
                        </h1>
                    </div>
                    <div className="hidden md:block text-sm bg-white text-[#002A8C] px-4 py-1 rounded-full font-semibold">
                        {peminjaman.data.length} Permintaan
                    </div>
                </div>

                {/* Search */}
                <div className="mb-6 max-w-7xl mx-auto">
                    <div className="relative">
                        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari siswa, judul buku, atau NISN..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                </div>

                {/* Daftar Permintaan */}
                {peminjaman.data.length === 0 ? (
                    <div className="bg-white rounded-xl shadow-lg p-12 text-center max-w-2xl mx-auto">
                        <FaClipboardCheck className="mx-auto text-5xl text-gray-300 mb-4" />
                        <h3 className="text-lg font-medium text-gray-800">
                            Tidak Ada Permintaan
                        </h3>
                        <p className="text-gray-600">
                            Saat ini tidak ada peminjaman yang menunggu
                            validasi.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-5 max-w-7xl mx-auto">
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                            {peminjaman.data.map((data) => (

                                <div
                                    key={data.id}
                                    className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 border border-gray-100 overflow-hidden"
                                >
                                    <div className="flex p-4 gap-4">
                                        {/* Cover Buku */}
                                        <div className="w-24 h-32 rounded-lg overflow-hidden shadow-md border border-gray-200">
                                            <img
                                                src={`/storage/${data.cover}`}
                                                alt={data.judul}
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    (
                                                        e.target as HTMLImageElement
                                                    ).src =
                                                        "/images/default-book.png";
                                                }}
                                            />
                                        </div>

                                        {/* Detail */}
                                        <div className="flex flex-col justify-between flex-1">
                                            <div>
                                                <h3 className="font-bold text-lg text-gray-800">
                                                    {data.judul}
                                                </h3>
                                                <p className="text-sm text-gray-500 mb-2">
                                                    Oleh {data.penulis}
                                                </p>

                                                <div className="text-sm text-gray-700 space-y-1">
                                                    <p>
                                                        <span className="font-medium">
                                                            Siswa:
                                                        </span>{" "}
                                                        {data.nama}
                                                    </p>
                                                    <p>
                                                        <span className="font-medium">
                                                            Kelas:
                                                        </span>{" "}
                                                        {data.kelas}
                                                    </p>
                                                    <p>
                                                        <span className="font-medium">
                                                            Jumlah:
                                                        </span>{" "}
                                                        {data.jumlah} Eksemplar
                                                    </p>
                                                </div>

                                                <p className="text-xs text-gray-500 mt-2">
                                                    Tanggal Peminjaman :{" "}
                                                    {formatDate(
                                                        data.tanggal_peminjaman,
                                                    )}
                                                </p>
                                            </div>

                                            {/* Button */}
                                            <Link
                                                href={route(
                                                    "petugas.validasi-peminjaman.detail",
                                                    data.id,
                                                )}
                                                className="mt-4 inline-block text-center px-4 py-2 rounded-lg text-white font-medium transition duration-200"
                                                style={{
                                                    backgroundColor: "#002A8C",
                                                }}
                                            >
                                                Lihat Detail
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="mt-8 text-center text-sm text-gray-500">
                    Klik pada permintaan untuk melihat detail dan melakukan
                    validasi.
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
