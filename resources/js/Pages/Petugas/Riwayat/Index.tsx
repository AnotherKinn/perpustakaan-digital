// resources/js/Pages/Petugas/RiwayatPeminjaman.tsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { formatStatus } from '@/utils/formatStatus';
import { formatDate } from '@/utils/getFormatDate';
import { Head } from '@inertiajs/react';
import { FaHistory, FaBook, FaUser, FaCalendarAlt, FaClock, FaCheckCircle, FaExclamationCircle, FaFileExport, FaSearch } from 'react-icons/fa';

type dataPeminjaman = {
    id: number;
    nama: string;
    username: string;
    kelas: string;
    jurusan: string;
    judul: string;
    cover: string;
    penerbit: string;
    tahun_terbit: string;
    isbn: string;
    kategori: string;
    penulis: string;
    tanggal_peminjaman: string;
    tanggal_jatuh_tempo: string;
    tanggal_kembali: string;
    jumlah: number;
    status: string;
    nomor_telepon: string;
}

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
}

type PageProps = {
    peminjaman: Paginated<dataPeminjaman>;
}

export default function RiwayatPeminjamanPetugas({ peminjaman }: PageProps) {
    console.log(peminjaman.data)
    // Dummy data riwayat peminjaman
    const borrowHistory = [
        {
            id: 1,
            student: { name: "Aji Pamungkas", nisn: "0861231765", class: "11 PPLG 2" },
            book: { title: "Clean Code", author: "Robert C. Martin" },
            borrowedAt: "2025-12-20",
            dueDate: "2025-12-27",
            returnedAt: null,
            status: "Sedang Dipinjam",
            overdueDays: 0,
        },
        {
            id: 2,
            student: { name: "Mulyono", nisn: "0861231766", class: "11 PPLG 1" },
            book: { title: "Laskar Pelangi", author: "Andrea Hirata" },
            borrowedAt: "2025-12-10",
            dueDate: "2025-12-17",
            returnedAt: "2025-12-16",
            status: "Dikembalikan Tepat Waktu",
            overdueDays: 0,
        },
        {
            id: 3,
            student: { name: "Rina Sari", nisn: "0861231768", class: "11 RPL 3" },
            book: { title: "Atomic Habits", author: "James Clear" },
            borrowedAt: "2025-11-25",
            dueDate: "2025-12-02",
            returnedAt: "2025-12-05",
            status: "Terlambat 3 Hari",
            overdueDays: 3,
        },
        {
            id: 4,
            student: { name: "Dedi Prasetyo", nisn: "0861231769", class: "11 TKJ 1" },
            book: { title: "Robin Hood", author: "Howard Pyle" },
            borrowedAt: "2025-12-01",
            dueDate: "2025-12-08",
            returnedAt: null,
            status: "Terlambat 19 Hari",
            overdueDays: 19,
        },
        {
            id: 5,
            student: { name: "Bahili", nisn: "0861231767", class: "11 PPLG 2" },
            book: { title: "Thinking, Fast and Slow", author: "Daniel Kahneman" },
            borrowedAt: "2025-11-10",
            dueDate: "2025-11-17",
            returnedAt: "2025-11-15",
            status: "Dikembalikan Tepat Waktu",
            overdueDays: 0,
        },
    ];

    const getStatusConfig = (status: string) => {
        if (status === "terlambat" ) {
            return {
                badgeClass: 'bg-red-100 text-red-800',
                icon: <FaExclamationCircle className="text-red-500" />,
            };
        } else if (status === "dipinjam") {
            return {
                badgeClass: 'bg-yellow-100 text-yellow-800',
                icon: <FaClock className="text-yellow-500" />,
            };
        } else if (status === "dikembalikan") {
            return {
                badgeClass: 'bg-green-100 text-green-800',
                icon: <FaCheckCircle className="text-green-500" />,
            };
        } else {
            return {
                badgeClass: 'bg-gray-100 text-gray-800',
                icon: <FaBook className="text-gray-500" />,
            };
        }
    };

    // Fungsi export (kosong, bisa kamu isi nanti)
    const handleExport = () => {
        // alert("Fitur export akan diintegrasikan nanti.");
        // Contoh: window.location.href = route('petugas.riwayat.export');
        window.location.href = route('petugas.riwayat-peminjaman.export');
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Riwayat Peminjaman
                </h2>
            }>
            <Head title="Riwayat Peminjaman" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="mb-6 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center space-x-3">
                        <FaHistory className="text-purple-600 text-2xl" />
                        <h1 className="text-2xl font-bold text-gray-800">Riwayat Peminjaman Buku</h1>
                    </div>

                    {/* Export Button */}
                    <button
                        onClick={handleExport}
                        className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition flex items-center space-x-1"
                    >
                        <FaFileExport className="text-sm" />
                        <span>Export Data</span>
                    </button>
                </div>

                {/* Search & Filter */}
                <div className="mb-6 flex flex-col sm:flex-row gap-4 max-w-7xl mx-auto">
                    <div className="relative flex-1">
                        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari siswa, judul buku, atau NISN..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                    </div>

                    {/* Filter Status (opsional) */}
                    <div className="flex space-x-2">
                        <button className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
                            Semua
                        </button>
                        <button className="px-3 py-2 bg-purple-100 border border-purple-300 rounded-lg text-sm font-medium text-purple-800">
                            Sedang Dipinjam
                        </button>
                        <button className="px-3 py-2 bg-gray-100 border border-gray-300 rounded-lg text-sm hover:bg-gray-200">
                            Selesai
                        </button>
                    </div>
                </div>

                {/* Riwayat List */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden max-w-7xl mx-auto">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">No</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Siswa</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Buku</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pinjam</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Jatuh Tempo</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dikembalikan</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {peminjaman.data.map((data, index) => {
                                    const config = getStatusConfig(data.status);
                                    return (
                                        <tr key={data.id} className="hover:bg-gray-50 transition">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {index + 1}
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="font-medium text-gray-900">{data.nama}</p>
                                                <p className="text-xs text-gray-500">{data.kelas}</p>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="font-medium text-gray-900">{data.judul}</p>
                                                <p className="text-xs text-gray-500">oleh {data.penulis}</p>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {formatDate(data.tanggal_peminjaman)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {formatDate(data.tanggal_jatuh_tempo)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {formatDate(data.tanggal_kembali)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center space-x-1">
                                                    {config.icon}
                                                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${config.badgeClass}`}>
                                                        {formatStatus(data.status)}
                                                    </span>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Footer Note */}
                <div className="mt-8 text-center text-sm text-gray-500">
                    Riwayat mencakup semua aktivitas peminjaman dari seluruh siswa.
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
