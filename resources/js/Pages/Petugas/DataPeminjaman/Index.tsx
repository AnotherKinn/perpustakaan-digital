// resources/js/Pages/Petugas/DataPeminjaman/Index.tsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { FaBook, FaUser, FaCalendarAlt, FaCheckCircle, FaClock, FaExclamationTriangle, FaSearch } from 'react-icons/fa';

type Siswa = {
    id: number;
    nama: string;
    nisn: string;
};

type Buku = {
    id: number;
    judul: string;
    penulis: string;
};

type Peminjaman = {
    id: number;
    siswa: Siswa;
    buku: Buku;
    tanggal_pinjam: string;
    tanggal_jatuh_tempo: string;
    status: 'dipinjam' | 'overdue' | 'completed';
    is_returned: boolean;
};

// Dummy data
const dummyPeminjaman: Peminjaman[] = [
    {
        id: 1,
        siswa: { id: 101, nama: "Aji Pamungkas", nisn: "0861231765" },
        buku: { id: 1, judul: "Clean Code", penulis: "Robert C. Martin" },
        tanggal_pinjam: "2026-01-01",
        tanggal_jatuh_tempo: "2026-01-15",
        status: "dipinjam",
        is_returned: false,
    },
    {
        id: 2,
        siswa: { id: 102, nama: "Mulyono", nisn: "0861231766" },
        buku: { id: 2, judul: "Laskar Pelangi", penulis: "Andrea Hirata" },
        tanggal_pinjam: "2025-12-20",
        tanggal_jatuh_tempo: "2026-01-03",
        status: "overdue",
        is_returned: false,
    },
    {
        id: 3,
        siswa: { id: 103, nama: "Rina Sari", nisn: "0861231768" },
        buku: { id: 3, judul: "Atomic Habits", penulis: "James Clear" },
        tanggal_pinjam: "2025-12-10",
        tanggal_jatuh_tempo: "2025-12-24",
        status: "completed",
        is_returned: true,
    },
];


type dataPeminjaman = {
    id: number;
    nama: string;
    username: string;
    kelas: string;
    judul: string;
    penulis: string;
    tanggal_pinjam: string;
    tanggal_jatuh_tempo: string;
    tanggal_kembali: string;
    status: string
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
export default function IndexDataPeminjaman({ peminjaman }: PageProps) {
    console.log(peminjaman)
    const handleConfirmReturn = (id: number) => {
        router.put(route("petugas.data-peminjaman.konfirmasi", id));
    };

    const handlePunishment = (id: number) => {
        if (confirm("Apakah buku ini sudah dikembalikan?")) {
            alert(`Pengembalian peminjaman #${id} telah dikonfirmasi.`);
            // Di produksi: kirim ke backend
        }
    }

    const getStatusConfig = (status: string) => {
        switch (status) {
            case 'dipinjam':
                return {
                    badgeClass: 'bg-blue-100 text-blue-800',
                    icon: <FaClock className="text-blue-500" />,
                };
            case 'overdue':
                return {
                    badgeClass: 'bg-red-100 text-red-800',
                    icon: <FaExclamationTriangle className="text-red-500" />,
                };
            case 'completed':
                return {
                    badgeClass: 'bg-green-100 text-green-800',
                    icon: <FaCheckCircle className="text-green-500" />,
                };
            default:
                return {
                    badgeClass: 'bg-gray-100 text-gray-800',
                    icon: <FaBook className="text-gray-500" />,
                };
        }
    };

    const formatDate = (dateString: string): string => {
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Data Peminjaman
                </h2>
            }
        >
            <Head title="Data Peminjaman" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 shadow-md flex items-center space-x-3">
                    <FaBook className="text-blue-600 text-2xl" />
                    <h1 className="text-2xl font-bold text-gray-800">Data Peminjaman Buku</h1>
                </div>

                {/* Search & Filter */}
                <div className="mb-6 flex flex-col sm:flex-row gap-4 max-w-7xl mx-auto">
                    <div className="relative flex-1">
                        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari nama siswa, judul buku, atau NISN..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <div className="flex space-x-2">
                        <button className="px-3 py-2 bg-blue-100 border border-blue-300 rounded-lg text-sm font-medium text-blue-800">
                            Semua Status
                        </button>
                        <button className="px-3 py-2 bg-gray-100 border border-gray-300 rounded-lg text-sm hover:bg-gray-200">
                            Dipinjam
                        </button>
                        <button className="px-3 py-2 bg-gray-100 border border-gray-300 rounded-lg text-sm hover:bg-gray-200">
                            Terlambat
                        </button>
                    </div>
                </div>

                {/* Table */}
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
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {peminjaman.data.map((peminjaman, index) => {
                                    const config = getStatusConfig(peminjaman.status);
                                    return (
                                        <tr key={peminjaman.id} className="hover:bg-gray-50 transition">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {index + 1}
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="font-medium text-gray-900">{peminjaman.nama}</p>
                                                <p className="text-xs text-gray-500">NISN: {peminjaman.username}</p>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="font-medium text-gray-900">{peminjaman.judul}</p>
                                                <p className="text-xs text-gray-500">oleh {peminjaman.penulis}</p>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {formatDate(peminjaman.tanggal_pinjam)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {formatDate(peminjaman.tanggal_jatuh_tempo)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center space-x-1">
                                                    {config.icon}
                                                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${config.badgeClass}`}>
                                                        {peminjaman.status === 'dipinjam' ? 'Dipinjam' :
                                                         peminjaman.status === 'terlambat' ? 'Terlambat' : 'Selesai'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                {peminjaman.status === "terlambat" ? (
                                                    <button
                                                        onClick={() => handlePunishment(peminjaman.id)}
                                                        className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-xs rounded-lg transition"
                                                    >
                                                        Berikan Sanksi
                                                    </button>
                                                ) : (
                                                    <button
                                                        onClick={() => handleConfirmReturn(peminjaman.id)}
                                                        className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-xs rounded-lg transition"
                                                    >
                                                        Konfirmasi Pengembalian
                                                    </button>
                                                )}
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
                    Konfirmasi pengembalian hanya jika buku fisik sudah diterima.
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
