// resources/js/Pages/Admin/Dashboard.tsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { FaBook, FaCheckCircle, FaUser, FaHistory, FaShieldAlt, FaSearch, FaList } from 'react-icons/fa';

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
            icon: <FaBook className="text-purple-500" />,
            color: "bg-purple-50 border-purple-200",
            textColor: "text-purple-800",
            action: "Verifikasi Sekarang",
            route: "admin.verifikasi-buku.index"
        },
        {
            title: "Peminjaman Menunggu Validasi",
            value: peminjamanMenungguValidasi,
            icon: <FaHistory className="text-orange-500" />,
            color: "bg-orange-50 border-orange-200",
            textColor: "text-orange-800",
            action: "Validasi Sekarang",
            route: "admin.validasi-peminjaman.index"
        },
        {
            title: "Total Pengguna",
            value: totalPengguna,
            icon: <FaUser className="text-blue-500" />,
            color: "bg-blue-50 border-blue-200",
            textColor: "text-blue-800",
            action: "Kelola Pengguna",
            route: "admin.data-pengguna.index"
        },
        {
            title: "Buku Disetujui",
            value: totalBukuDisetujui,
            icon: <FaCheckCircle className="text-green-500" />,
            color: "bg-green-50 border-green-200",
            textColor: "text-green-800",
            action: "Lihat Semua",
            route: "admin.data-buku.index"
        },
    ];

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Dashboard Admin
                    </h2>
                </div>
            }
        >
            <Head title="Dashboard Admin" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">
                {/* Header Panel */}
                <div className="mb-6 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 shadow-md">
                    <div className="flex items-center space-x-3">
                        <div className="bg-purple-600 p-3 rounded-lg">
                            <FaShieldAlt className="text-white text-xl" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-gray-800">Panel Administrasi</h1>
                            <p className="text-sm text-gray-600">Kelola dan awasi seluruh aktivitas sistem</p>
                        </div>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className={`bg-white rounded-xl shadow-md p-5 border-l-4 ${stat.color} transition hover:shadow-lg cursor-pointer`}
                            onClick={() => window.location.href = route(stat.route)}
                        >
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-sm text-gray-600">{stat.title}</p>
                                    <p className={`text-2xl font-bold ${stat.textColor}`}>{stat.value}</p>
                                    <button className="mt-2 text-xs text-purple-600 font-medium hover:text-purple-800">
                                        {stat.action} →
                                    </button>
                                </div>
                                <div className="bg-white p-2 rounded-full">
                                    {stat.icon}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Quick Actions */}
                <div className="mb-8">
                    <h3 className="font-semibold text-lg text-gray-800 mb-4 flex items-center">
                        <FaList className="text-gray-600 mr-2" />
                        Navigasi Cepat
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <button
                            onClick={() => window.location.href = route('admin.verifikasi-buku.index')}
                            className="bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-lg text-center transition flex flex-col items-center"
                        >
                            <FaBook className="text-xl mb-2" />
                            Verifikasi Buku
                        </button>
                        <button
                            onClick={() => window.location.href = route('admin.validasi-peminjaman.index')}
                            className="bg-orange-600 hover:bg-orange-700 text-white p-4 rounded-lg text-center transition flex flex-col items-center"
                        >
                            <FaHistory className="text-xl mb-2" />
                            Validasi Peminjaman
                        </button>
                        <button
                            onClick={() => window.location.href = route('admin.data-pengguna.index')}
                            className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-lg text-center transition flex flex-col items-center"
                        >
                            <FaUser className="text-xl mb-2" />
                            Kelola Pengguna
                        </button>
                        <button
                            onClick={() => window.location.href = route('admin.data-buku.index')}
                            className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-lg text-center transition flex flex-col items-center"
                        >
                            <FaCheckCircle className="text-xl mb-2" />
                            Data Buku
                        </button>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="mb-8">
                    <h3 className="font-semibold text-lg text-gray-800 mb-4 flex items-center">
                        <FaSearch className="text-gray-600 mr-2" />
                        Aktivitas Terbaru
                    </h3>
                    <div className="bg-white rounded-xl shadow-lg p-5">
                        <div className="space-y-4">
                            <div className="flex items-start space-x-3">
                                <div className="bg-purple-100 p-2 rounded-full">
                                    <FaBook className="text-purple-600" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-800">
                                        {bukuMenungguVerifikasi > 0
                                            ? `${bukuMenungguVerifikasi} buku baru menunggu verifikasi`
                                            : "Tidak ada buku menunggu verifikasi"}
                                    </p>
                                    <p className="text-xs text-gray-500">Baru saja diajukan oleh petugas</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <div className="bg-orange-100 p-2 rounded-full">
                                    <FaHistory className="text-orange-600" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-800">
                                        {peminjamanMenungguValidasi > 0
                                            ? `${peminjamanMenungguValidasi} permintaan peminjaman menunggu validasi`
                                            : "Tidak ada peminjaman menunggu validasi"}
                                    </p>
                                    <p className="text-xs text-gray-500">Perlu konfirmasi segera</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Note */}
                <div className="mt-8 text-center text-sm text-gray-500">
                    Sebagai admin, Anda bertanggung jawab atas keakuratan data dan keamanan sistem.
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
