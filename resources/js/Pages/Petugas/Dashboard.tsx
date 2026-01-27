// resources/js/Pages/Petugas/Dashboard.tsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { FaBook, FaClock, FaExclamationCircle, FaCheckCircle, FaUsers, FaMedal, FaTrophy } from 'react-icons/fa';

type RankingSiswa = {
    id: number;
    nama: string;
    nama_kelas: string;
    point: number;
};

type DashboardProps = {
    totalBuku: number;
    bukuSedangDipinjam: number;
    bukuSedangDipinjamTerlambat: number;
    bukuTersedia: number;
    dataRanking: RankingSiswa[];
};

export default function DashboardPetugas({
    totalBuku,
    bukuSedangDipinjam,
    bukuSedangDipinjamTerlambat,
    bukuTersedia,
    dataRanking
}: DashboardProps) {
    // Stats dari database
    const stats = [
        {
            title: "Total Buku",
            value: totalBuku,
            subtitle: `${totalBuku} judul tersedia`,
            icon: <FaBook className="text-blue-500" />,
            color: "bg-blue-50 border-blue-200",
            textColor: "text-blue-800",
        },
        {
            title: "Sedang Dipinjam",
            value: bukuSedangDipinjam,
            subtitle: `${bukuSedangDipinjam} peminjaman aktif`,
            icon: <FaClock className="text-yellow-500" />,
            color: "bg-yellow-50 border-yellow-200",
            textColor: "text-yellow-800",
        },
        {
            title: "Terlambat",
            value: bukuSedangDipinjamTerlambat,
            subtitle: "Perlu tindak lanjut",
            icon: <FaExclamationCircle className="text-red-500" />,
            color: "bg-red-50 border-red-200",
            textColor: "text-red-800",
        },
        {
            title: "Tersedia",
            value: bukuTersedia,
            subtitle: "Siap dipinjam",
            icon: <FaCheckCircle className="text-green-500" />,
            color: "bg-green-50 border-green-200",
            textColor: "text-green-800",
        },
    ];

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Dashboard Petugas
                    </h2>
                </div>
            }
        >
            <Head title="Dashboard Petugas" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">
                {/* Header Panel */}
                <div className="mb-6 bg-white rounded-xl shadow-lg p-6 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="bg-blue-600 p-3 rounded-lg">
                            <FaBook className="text-white text-xl" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-gray-800">Perpustakaan Digital</h1>
                            <p className="text-sm text-gray-600">Panel Petugas</p>
                        </div>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className={`bg-white rounded-xl shadow-md p-5 border-l-4 ${stat.color} transition hover:shadow-lg`}
                        >
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-sm text-gray-600">{stat.title}</p>
                                    <p className={`text-2xl font-bold ${stat.textColor}`}>{stat.value}</p>
                                    <p className="text-xs text-gray-500 mt-1">{stat.subtitle}</p>
                                </div>
                                <div className="bg-white p-2 rounded-full">
                                    {stat.icon}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Leaderboard: Ranking Siswa */}
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-lg text-gray-800 flex items-center">
                            <FaTrophy className="text-yellow-500 mr-2" />
                            Ranking Siswa Teraktif
                        </h3>
                        <span className="text-sm text-gray-500">Top {dataRanking.length}</span>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                        {dataRanking.length > 0 ? (
                            dataRanking.map((student, index) => (
                                <div
                                    key={student.id}
                                    className={`p-4 flex items-center justify-between border-b border-gray-100 last:border-0 ${
                                        index === 0 ? 'bg-yellow-50' :
                                        index === 1 ? 'bg-gray-50' :
                                        index === 2 ? 'bg-orange-50' : 'bg-white'
                                    }`}
                                >
                                    <div className="flex items-center space-x-4">
                                        {/* Rank Badge */}
                                        <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm">
                                            {index === 0 ? (
                                                <span className="bg-yellow-500 w-8 h-8 rounded-full flex items-center justify-center">🥇</span>
                                            ) : index === 1 ? (
                                                <span className="bg-gray-400 w-8 h-8 rounded-full flex items-center justify-center">🥈</span>
                                            ) : index === 2 ? (
                                                <span className="bg-orange-600 w-8 h-8 rounded-full flex items-center justify-center">🥉</span>
                                            ) : (
                                                <span className="bg-gray-200 text-gray-800 w-8 h-8 rounded-full flex items-center justify-center">{index + 1}</span>
                                            )}
                                        </div>

                                        <div>
                                            <p className="font-medium text-gray-800">{student.nama}</p>
                                            <p className="text-xs text-gray-600">{student.nama_kelas}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-4">
                                        <div className="text-right">
                                            <p className="text-sm font-medium text-gray-800">
                                                {Math.floor(student.point / 10)} Buku
                                            </p>
                                            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                                                {student.point} Point
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-8 text-gray-500">
                                Belum ada data ranking.
                            </div>
                        )}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="mb-8">
                    <h3 className="font-semibold text-lg text-gray-800 mb-4">Aksi Cepat</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                        <button
                            onClick={() => window.location.href = route('petugas.data-buku.create')}
                            className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-lg text-center transition"
                        >
                            <FaBook className="mx-auto mb-2 text-xl" />
                            Tambah Buku
                        </button>
                        <button
                            onClick={() => window.location.href = route('petugas.data-siswa')}
                            className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-lg text-center transition"
                        >
                            <FaUsers className="mx-auto mb-2 text-xl" />
                            Kelola Peminjam
                        </button>
                        <button
                            onClick={() => window.location.href = route('petugas.validasi-peminjaman')}
                            className="bg-yellow-600 hover:bg-yellow-700 text-white p-4 rounded-lg text-center transition"
                        >
                            <FaExclamationCircle className="mx-auto mb-2 text-xl" />
                            Validasi Peminjaman
                        </button>
                        <button
                            onClick={() => window.location.href = route('petugas.riwayat-peminjaman')}
                            className="bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-lg text-center transition"
                        >
                            <FaClock className="mx-auto mb-2 text-xl" />
                            Riwayat Peminjaman
                        </button>
                    </div>
                </div>

                {/* Footer Note */}
                <div className="mt-8 text-center text-sm text-gray-500">
                    Pantau aktivitas membaca siswa dan berikan apresiasi untuk memotivasi literasi.
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
