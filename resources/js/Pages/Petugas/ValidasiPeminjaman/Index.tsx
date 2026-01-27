// resources/js/Pages/Petugas/ValidasiPeminjaman/Index.tsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { formatDate } from '@/utils/getFormatDate';
import { Head, Link } from '@inertiajs/react';
import { FaClipboardCheck, FaSearch, FaBook, FaUser, FaClock } from 'react-icons/fa';

type dataPeminjaman = {
    id: number;
    nama: string;
    kelas: string;
    jurusan: string;
    judul: string;
    penulis: string;
    tanggal_peminjaman: string;
    jumlah: number;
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
export default function IndexValidasiPeminjaman({peminjaman}: PageProps) {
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
    console.log(peminjaman.data)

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
                <div className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center space-x-3">
                        <FaClipboardCheck className="text-blue-600 text-2xl" />
                        <h1 className="text-2xl font-bold text-gray-800">Validasi Peminjaman Buku</h1>
                    </div>
                    <div className="text-sm text-gray-600 bg-blue-100 px-3 py-1 rounded-full">
                        {peminjaman.data.length} permintaan menunggu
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
                        <h3 className="text-lg font-medium text-gray-800">Tidak Ada Permintaan</h3>
                        <p className="text-gray-600">Saat ini tidak ada peminjaman yang menunggu validasi.</p>
                    </div>
                ) : (
                    <div className="space-y-5 max-w-7xl mx-auto">
                        {peminjaman.data.map((data) => (
                            <Link
                                key={data.id}
                                href={route('petugas.validasi-peminjaman.detail', data.id)}
                                as="div"
                                className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition cursor-pointer"
                            >
                                <div className="flex flex-col md:flex-row gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-start">
                                            <div className="bg-gray-300 w-10 h-10 rounded-full flex items-center justify-center text-white font-medium mr-3">
                                                {data.nama.charAt(0)}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-800">{data.nama}</h3>
                                                <p className="text-sm text-gray-600">{data.kelas}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex-1">
                                        <h4 className="font-medium text-gray-800">{data.judul}</h4>
                                        <p className="text-sm text-gray-600">oleh {data.penulis}</p>
                                    </div>

                                    <div className="md:w-48 text-right">
                                        <div className="flex items-center text-sm text-gray-600 mb-1">
                                            <FaClock className="mr-1" />
                                            {formatDate(data.tanggal_peminjaman)}
                                        </div>
                                        <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                            {data.jumlah} eksemplar
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}

                <div className="mt-8 text-center text-sm text-gray-500">
                    Klik pada permintaan untuk melihat detail dan melakukan validasi.
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
