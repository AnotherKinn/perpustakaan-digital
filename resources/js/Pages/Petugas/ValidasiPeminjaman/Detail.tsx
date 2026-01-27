// resources/js/Pages/Petugas/ValidasiPeminjaman/Show.tsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { formatDate } from '@/utils/getFormatDate';
import { Head, router } from '@inertiajs/react';
import { FormEvent } from 'react';
import { FaClipboardCheck, FaBook, FaUser, FaClock, FaCalendarAlt, FaCheckCircle, FaTimesCircle, FaArrowLeft } from 'react-icons/fa';

type dataPeminjaman = {
    id: number;
    nama: string;
    username: string;
    kelas: string;
    jurusan: string;
    judul: string;
    cover: string;
    penulis: string;
    isbn: string;
    kategori: string;
    penerbit: string;
    tahun_terbit: string;
    tanggal_peminjaman: string;
    tanggal_jatuh_tempo: string;
    jumlah: number;
    nomor_telepon: string;

}

type PageProps = {
    peminjaman: dataPeminjaman;
}

export default function DetailValidasi({ peminjaman }: PageProps) {
    console.log(peminjaman.nomor_telepon)
    // Dummy data detail peminjaman
    const request = {
        id: 101,
        student: {
            name: "Aji Pamungkas",
            nisn: "0861231765",
            class: "11 PPLG 2",
            phone: "082329453188",
            points: 100,
        },
        book: {
            title: "Clean Code",
            author: "Robert C. Martin",
            isbn: "978-0-13-235088-4",
            publisher: "Prentice Hall",
            year: 2008,
            category: "Programming",
            coverUrl: "https://via.placeholder.com/300x450/60A5FA/FFFFFF?text=Clean+Code",
        },
        requestedAt: "2025-12-27 10:30",
        quantity: 1,
        dueDate: "2026-01-10", // 14 hari setelah validasi
    };

    const handleValidate = (e: FormEvent) => {
        e.preventDefault();
        router.put(route("petugas.validasi-peminjaman.validate", peminjaman.id));
    };

    const handleReject = (e: FormEvent) => {
        e.preventDefault();
        router.put(route("petugas.validasi-peminjaman.reject", peminjaman.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Detail Validasi
                </h2>
            }
        >
            <Head title="Detail Validasi Peminjaman" />

            <div className="py-6 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
                {/* Back Button */}
                <button
                    onClick={() => window.history.back()}
                    className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
                >
                    <FaArrowLeft className="mr-2" />
                    Kembali ke Daftar
                </button>

                {/* Header */}
                <div className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 shadow-md flex items-center space-x-3">
                    <FaClipboardCheck className="text-blue-600 text-2xl" />
                    <h1 className="text-2xl font-bold text-gray-800">Detail Permintaan Peminjaman</h1>
                </div>

                {/* Siswa Section */}
                <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                    <h2 className="font-semibold text-lg text-gray-800 mb-4 flex items-center">
                        <FaUser className="text-gray-500 mr-2" />
                        Data Siswa
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm text-gray-600">Nama Lengkap</p>
                            <p className="font-medium">{peminjaman.nama}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">NISN</p>
                            <p className="font-medium">{peminjaman.username}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Kelas</p>
                            <p className="font-medium">{peminjaman.kelas}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">No. HP</p>
                            <p className="font-medium">{peminjaman.nomor_telepon}</p>
                        </div>
                        {/* <div>
                            <p className="text-sm text-gray-600">Poin Literasi</p>
                            <span className="inline-block px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                                {peminjaman.student.points} Point
                            </span>
                        </div> */}
                    </div>
                </div>

                {/* Buku Section */}
                <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                    <h2 className="font-semibold text-lg text-gray-800 mb-4 flex items-center">
                        <FaBook className="text-gray-500 mr-2" />
                        Data Buku
                    </h2>
                    <div className="flex flex-col md:flex-row gap-6">
                        <div className="md:w-1/3">
                            <img
                                src={peminjaman.cover ? `/storage/${peminjaman.cover}` : "https://via.placeholder.com/300x450/60A5FA/FFFFFF?text=Clean+Code"}
                                alt={peminjaman.judul}
                                className="w-full h-auto rounded-lg border"
                            />
                        </div>
                        <div className="md:w-2/3 space-y-3">
                            <div>
                                <p className="text-sm text-gray-600">Judul</p>
                                <p className="font-medium">{peminjaman.judul}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Penulis</p>
                                <p className="font-medium">{peminjaman.penulis}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Penerbit</p>
                                <p className="font-medium">{peminjaman.penerbit} ({peminjaman.tahun_terbit})</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">ISBN</p>
                                <p className="font-medium">{peminjaman.isbn}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Kategori</p>
                                <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                    {peminjaman.kategori}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Informasi Peminjaman */}
                <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                    <h2 className="font-semibold text-lg text-gray-800 mb-4 flex items-center">
                        <FaClock className="text-gray-500 mr-2" />
                        Informasi Peminjaman
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm text-gray-600">Tanggal Ajukan</p>
                            <p className="font-medium">{formatDate(peminjaman.tanggal_peminjaman)}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Jumlah Buku</p>
                            <p className="font-medium">{peminjaman.jumlah} eksemplar</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Jatuh Tempo (jika validasi)</p>
                            <p className="font-medium">{formatDate(peminjaman.tanggal_jatuh_tempo)}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Status</p>
                            <span className="inline-block px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                                Menunggu Validasi
                            </span>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-end">
                    <button
                        onClick={handleReject}
                        className="px-5 py-2.5 border border-red-600 text-red-600 rounded-lg hover:bg-red-50 transition flex items-center"
                    >
                        <FaTimesCircle className="mr-2" />
                        Tolak
                    </button>
                    <button
                        onClick={handleValidate}
                        className="px-5 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center"
                    >
                        <FaCheckCircle className="mr-2" />
                        Validasi
                    </button>
                </div>

                <div className="mt-8 text-center text-sm text-gray-500">
                    Pastikan data siswa dan buku sesuai sebelum melakukan validasi.
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
