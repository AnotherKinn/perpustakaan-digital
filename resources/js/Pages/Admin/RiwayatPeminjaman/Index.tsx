import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import {
    FaHistory,
    FaSearch,
    FaFileExport,
    FaCheckCircle,
    FaClock,
    FaExclamationCircle,
} from "react-icons/fa";

interface Riwayat {
    id: number;
    nama: string;
    kelas: string;
    judul: string;
    penulis: string;
    tanggal_pinjam: string;
    tanggal_jatuh_tempo: string;
    tanggal_kembali: string | null;
    status: string;
}

type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
};

type Props = {
    riwayatPeminjaman: Paginated<Riwayat>;
};

export default function RiwayatIndex({ riwayatPeminjaman }: Props) {
    const formatDate = (date: string | null) => {
        if (!date) return "-";
        return new Date(date).toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    };

    const handleExport = () => {
        window.location.href = route("admin.riwayat.export");
    };

    const getStatusBadge = (status: string) => {
        if (status === "terlambat") {
            return "bg-red-100 text-red-700";
        }
        if (status === "dipinjam") {
            return "bg-yellow-100 text-yellow-700";
        }
        return "bg-green-100 text-green-700";
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Manajemen Riwayat Peminjaman
                </h2>
            }
        >
            <Head title="Riwayat Peminjaman" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">

                {/* 🔷 HERO HEADER */}
                <div
                    className="mb-6 rounded-2xl p-6 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                    style={{
                        background:
                            "linear-gradient(90deg, #002A8C, #4C0182)",
                    }}
                >
                    <div className="flex items-center gap-4 text-white">
                        <FaHistory className="text-3xl hidden md:block" />
                        <div>
                            <h1 className="text-2xl font-bold">
                                Riwayat Peminjaman
                            </h1>
                            <p className="text-sm opacity-80">
                                Monitoring seluruh aktivitas peminjaman siswa
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={handleExport}
                        className="bg-white text-[#002A8C] px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition flex items-center gap-2"
                    >
                        <FaFileExport />
                        Export Data
                    </button>
                </div>

                {/* 📊 STATISTICS */}
                <div className="grid md:grid-cols-3 gap-6 mb-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-[#002A8C]">
                        <p className="text-sm font-bold text-[#4C0182] uppercase">
                            Total Transaksi
                        </p>
                        <p className="text-3xl font-bold text-[#4C0182] mt-1">
                            {riwayatPeminjaman.total}
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-[#002A8C]">
                        <p className="text-sm font-bold text-[#4C0182] uppercase">
                            Sedang Dipinjam
                        </p>
                        <p className="text-3xl font-bold text-[#4C0182] mt-1">
                            {riwayatPeminjaman.data.filter(r => r.status === "dipinjam").length}
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-[#002A8C]">
                        <p className="text-sm font-bold text-[#4C0182] uppercase">
                            Terlambat
                        </p>
                        <p className="text-3xl font-bold text-red-600 mt-1">
                            {riwayatPeminjaman.data.filter(r => r.status === "terlambat").length}
                        </p>
                    </div>
                </div>

                {/* 🔍 SEARCH */}
                <div className="bg-white p-4 rounded-2xl shadow-md mb-6">
                    <div className="relative">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari siswa, buku, atau status..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#002A8C] focus:border-transparent"
                        />
                    </div>
                </div>

                {/* 📋 TABLE */}
                <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead
                                style={{
                                    background:
                                        "linear-gradient(90deg, #002A8C, #4C0182)",
                                }}
                            >
                                <tr className="text-white text-xs uppercase tracking-wider">
                                    <th className="px-6 py-3">No</th>
                                    <th className="px-6 py-3">Siswa</th>
                                    <th className="px-6 py-3">Buku</th>
                                    <th className="px-6 py-3">Pinjam</th>
                                    <th className="px-6 py-3">Jatuh Tempo</th>
                                    <th className="px-6 py-3">Dikembalikan</th>
                                    <th className="px-6 py-3">Status</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200">
                                {riwayatPeminjaman.data.map((r, index) => (
                                    <tr key={r.id} className="hover:bg-gray-50 transition">
                                        <td className="px-6 py-4 text-sm">
                                            {(riwayatPeminjaman.current_page - 1) *
                                                riwayatPeminjaman.per_page +
                                                index +
                                                1}
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="font-medium text-gray-800">
                                                {r.nama}
                                            </div>
                                            <div className="text-xs text-gray-500">
                                                {r.kelas}
                                            </div>
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="font-medium text-gray-800">
                                                {r.judul}
                                            </div>
                                            <div className="text-xs text-gray-500">
                                                oleh {r.penulis}
                                            </div>
                                        </td>

                                        <td className="px-6 py-4">
                                            {formatDate(r.tanggal_pinjam)}
                                        </td>

                                        <td className="px-6 py-4">
                                            {formatDate(r.tanggal_jatuh_tempo)}
                                        </td>

                                        <td className="px-6 py-4">
                                            {formatDate(r.tanggal_kembali)}
                                        </td>

                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusBadge(
                                                    r.status,
                                                )}`}
                                            >
                                                {r.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="mt-8 text-center text-sm text-gray-400">
                    Sistem Manajemen Perpustakaan Digital • Role Admin
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
