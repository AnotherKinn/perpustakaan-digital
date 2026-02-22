import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import {
    FaBook,
    FaClock,
    FaExclamationCircle,
    FaCheckCircle,
    FaUsers,
    FaTrophy
} from 'react-icons/fa';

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

    const stats = [
        {
            title: "Total Buku",
            value: totalBuku,
            icon: <FaBook />,
            color: "text-[#002A8C]"
        },
        {
            title: "Sedang Dipinjam",
            value: bukuSedangDipinjam,
            icon: <FaClock />,
            color: "text-yellow-500"
        },
        {
            title: "Terlambat",
            value: bukuSedangDipinjamTerlambat,
            icon: <FaExclamationCircle />,
            color: "text-red-500"
        },
        {
            title: "Tersedia",
            value: bukuTersedia,
            icon: <FaCheckCircle />,
            color: "text-green-600"
        },
    ];

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Dashboard Petugas
                </h2>
            }
        >
            <Head title="Dashboard Petugas" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">

                {/* 🔷 Hero Section */}
                <div className="mb-8 bg-gradient-to-r from-[#002A8C] to-[#4C0182] text-white rounded-2xl p-8 shadow-lg">
                    <h1 className="text-2xl md:text-3xl font-bold mb-2">
                        Panel Manajemen E-Pustaka
                    </h1>
                    <p className="text-sm opacity-90">
                        Pantau aktivitas peminjaman, ketersediaan buku, dan performa siswa dalam satu dashboard terintegrasi.
                    </p>
                </div>

                {/* 📊 Statistik */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition border border-gray-100"
                        >
                            <div className={`text-2xl mb-3 ${stat.color}`}>
                                {stat.icon}
                            </div>
                            <p className="text-sm text-gray-500">{stat.title}</p>
                            <p className={`text-3xl font-bold ${stat.color}`}>
                                {stat.value}
                            </p>
                        </div>
                    ))}
                </div>

                {/* 🏆 Ranking */}
                <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-10">
                    <div className="p-6 border-b flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <FaTrophy className="text-yellow-500 text-xl" />
                            <h3 className="text-lg font-semibold text-gray-800">
                                Ranking Siswa Teraktif
                            </h3>
                        </div>
                        <span className="text-sm text-gray-500">
                            Top {dataRanking.length}
                        </span>
                    </div>

                    <div className="divide-y">
                        {dataRanking.length > 0 ? (
                            dataRanking.map((student, index) => (
                                <div
                                    key={student.id}
                                    className="p-5 flex items-center justify-between hover:bg-gray-50 transition"
                                >
                                    <div className="flex items-center space-x-4">
                                        <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 font-bold text-sm">
                                            {index + 1}
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-800">
                                                {student.nama}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                {student.nama_kelas}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="text-right">
                                        <p className="font-semibold text-gray-800">
                                            {Math.floor(student.point / 10)} Buku
                                        </p>
                                        <span className="inline-block mt-1 px-3 py-1 text-xs rounded-full bg-[#002A8C]/10 text-[#002A8C]">
                                            {student.point} Point
                                        </span>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="p-8 text-center text-gray-500">
                                Belum ada data ranking.
                            </div>
                        )}
                    </div>
                </div>

                {/* ⚡ Quick Actions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

                    <ActionCard
                        title="Tambah Buku"
                        icon={<FaBook />}
                        routeName="petugas.data-buku.create"
                    />

                    <ActionCard
                        title="Kelola Peminjam"
                        icon={<FaUsers />}
                        routeName="petugas.data-siswa"
                    />

                    <ActionCard
                        title="Validasi"
                        icon={<FaExclamationCircle />}
                        routeName="petugas.validasi-peminjaman"
                    />

                    <ActionCard
                        title="Riwayat"
                        icon={<FaClock />}
                        routeName="petugas.riwayat-peminjaman"
                    />

                </div>

                {/* Footer */}
                <div className="mt-12 text-center text-sm text-gray-500">
                    Sistem monitoring literasi dan manajemen perpustakaan sekolah.
                </div>

            </div>
        </AuthenticatedLayout>
    );
}


/* 🔹 Reusable Action Card */
function ActionCard({
    title,
    icon,
    routeName
}: {
    title: string;
    icon: React.ReactNode;
    routeName: string;
}) {
    return (
        <div
            onClick={() => window.location.href = route(routeName)}
            className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-lg hover:bg-gray-50 transition border border-gray-100"
        >
            <div className="text-2xl text-[#002A8C] mb-3">
                {icon}
            </div>
            <span className="text-sm font-medium text-gray-800">
                {title}
            </span>
        </div>
    );
}
