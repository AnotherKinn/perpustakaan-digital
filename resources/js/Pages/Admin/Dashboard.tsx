// resources/js/Pages/Admin/Dashboard.tsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import {
    FaBook,
    FaCheckCircle,
    FaUser,
    FaHistory,
    FaShieldAlt,
    FaSearch,
    FaArrowRight
} from 'react-icons/fa';

type DashboardProps = {
    bukuMenungguVerifikasi: number;
    peminjamanMenungguValidasi: number;
    totalPengguna: number;
    totalBukuDisetujui: number;
};

export default function DashboardAdmin({
    bukuMenungguVerifikasi,
    peminjamanMenungguValidasi,
    totalPengguna,
    totalBukuDisetujui
}: DashboardProps) {

    const stats = [
        {
            title: "Buku Menunggu Verifikasi",
            value: bukuMenungguVerifikasi,
            icon: <FaBook />,
            route: "admin.verifikasi-buku.index"
        },
        {
            title: "Peminjaman Menunggu Validasi",
            value: peminjamanMenungguValidasi,
            icon: <FaHistory />,
            route: "admin.validasi-peminjaman.index"
        },
        {
            title: "Total Pengguna",
            value: totalPengguna,
            icon: <FaUser />,
            route: "admin.data-pengguna.index"
        },
        {
            title: "Buku Disetujui",
            value: totalBukuDisetujui,
            icon: <FaCheckCircle />,
            route: "admin.data-buku.index"
        },
    ];

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Dashboard Admin
                </h2>
            }
        >
            <Head title="Dashboard Admin" />

            <div className="py-8 px-4 sm:px-6 lg:px-8 space-y-8">

                {/* HEADER BRAND PANEL */}
                <div className="bg-gradient-to-r from-[#002A8C] to-[#4C0182] rounded-2xl p-8 text-white shadow-xl">
                    <div className="flex items-center gap-4">
                        <div className="bg-white/20 p-4 rounded-xl backdrop-blur-sm">
                            <FaShieldAlt className="text-2xl" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold">
                                Panel Administrasi
                            </h1>
                            <p className="text-white/80 text-sm mt-1">
                                Kelola, validasi, dan awasi seluruh aktivitas sistem perpustakaan.
                            </p>
                        </div>
                    </div>
                </div>

                {/* STAT CARDS */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            onClick={() => window.location.href = route(stat.route)}
                            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 cursor-pointer border border-gray-100 group"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="bg-gradient-to-r from-[#002A8C] to-[#4C0182] text-white p-3 rounded-xl shadow-md">
                                    {stat.icon}
                                </div>
                                <FaArrowRight className="text-gray-300 group-hover:text-[#002A8C] transition" />
                            </div>

                            <p className="text-sm text-gray-500">
                                {stat.title}
                            </p>

                            <p className="text-3xl font-bold mt-1 bg-gradient-to-r from-[#002A8C] to-[#4C0182] bg-clip-text text-transparent">
                                {stat.value}
                            </p>
                        </div>
                    ))}
                </div>

                {/* AKTIVITAS TERBARU */}
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <h3 className="font-semibold text-lg text-gray-800 mb-6 flex items-center gap-2">
                        <FaSearch className="text-[#002A8C]" />
                        Aktivitas Terbaru
                    </h3>

                    <div className="space-y-6">

                        {/* Buku */}
                        <div className="flex items-start gap-4">
                            <div className="bg-gradient-to-r from-[#002A8C]/10 to-[#4C0182]/10 p-3 rounded-xl">
                                <FaBook className="text-[#002A8C]" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-800">
                                    {bukuMenungguVerifikasi > 0
                                        ? `${bukuMenungguVerifikasi} buku menunggu verifikasi`
                                        : "Tidak ada buku menunggu verifikasi"}
                                </p>
                                <p className="text-xs text-gray-500">
                                    Segera lakukan pengecekan dan persetujuan.
                                </p>
                            </div>
                        </div>

                        {/* Peminjaman */}
                        <div className="flex items-start gap-4">
                            <div className="bg-gradient-to-r from-[#002A8C]/10 to-[#4C0182]/10 p-3 rounded-xl">
                                <FaHistory className="text-[#4C0182]" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-800">
                                    {peminjamanMenungguValidasi > 0
                                        ? `${peminjamanMenungguValidasi} peminjaman menunggu validasi`
                                        : "Tidak ada peminjaman menunggu validasi"}
                                </p>
                                <p className="text-xs text-gray-500">
                                    Pastikan semua transaksi telah diperiksa.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

                {/* FOOTER NOTE */}
                <div className="text-center text-sm text-gray-500">
                    Anda memiliki kendali penuh terhadap sistem. Pastikan setiap validasi dilakukan dengan teliti.
                </div>

            </div>
        </AuthenticatedLayout>
    );
}
