// resources/js/Pages/Admin/VerifikasiDataBuku/Detail.tsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { FaBook, FaCheckCircle, FaTimesCircle, FaUser, FaTag, FaCalendarAlt, FaInfo } from 'react-icons/fa';

type Creator = {
    id: number;
    name: string;
};

type Buku = {
    id: number;
    judul: string;
    cover: string | null;
    penulis: string;
    penerbit: string;
    tahun_terbit: number;
    isbn: string;
    kategori: string;
    deskripsi: string | null;
    stok: number;
    created_at: string;
    created_by: string;
};

type Props = {
    buku: Buku;
};

export default function DetailVerifikasiBuku({ buku }: Props) {
    console.log(buku.kategori)
    const handleVerify = () => {
        if (confirm("Yakin ingin memverifikasi buku ini?")) {
            router.post(route('admin.verifikasi-buku.verify', buku.id));
        }
    };

    const handleReject = () => {
        if (confirm("Yakin ingin menolak buku ini?")) {
            router.post(route('admin.verifikasi-buku.reject', buku.id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Detail Verifikasi Buku
                </h2>
            }
        >
            <Head title={`Verifikasi: ${buku.judul}`} />

            <div className="py-6 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
                {/* Header Section */}
                <div className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 shadow-md flex items-center space-x-3">
                    <FaBook className="text-blue-600 text-2xl" />
                    <h1 className="text-2xl font-bold text-gray-800">Detail Buku</h1>
                </div>

                {/* Buku Detail Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cover Image - Diperbaiki */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                            {buku.cover ? (
                                <img
                                    src={`/storage/${buku.cover}`}
                                    alt={buku.judul}
                                    className="w-full h-80 object-cover object-center hover:scale-105 transition-transform"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x450/CCCCCC/FFFFFF?text=No+Cover';
                                    }}
                                />
                            ) : (
                                <div className="w-full h-80 flex items-center justify-center bg-gray-100">
                                    <FaBook className="text-gray-400 text-6xl" />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Book Info */}
                    <div className="lg:col-span-2 space-y-6">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800">{buku.judul}</h2>
                            <p className="text-lg text-gray-600">oleh {buku.penulis}</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h4 className="font-medium text-gray-800 mb-1">Penerbit</h4>
                                <p className="text-gray-700">{buku.penerbit}</p>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h4 className="font-medium text-gray-800 mb-1">Tahun Terbit</h4>
                                <p className="text-gray-700">{buku.tahun_terbit}</p>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h4 className="font-medium text-gray-800 mb-1">ISBN</h4>
                                <p className="text-gray-700">{buku.isbn}</p>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h4 className="font-medium text-gray-800 mb-1">Stok</h4>
                                <p className="text-gray-700">{buku.stok} eksemplar</p>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-lg">
                            <h4 className="font-medium text-gray-800 mb-2">Kategori</h4>
                            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                                {buku.kategori}
                            </span>
                        </div>

                        {buku.deskripsi && (
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h4 className="font-medium text-gray-800 mb-2">Deskripsi</h4>
                                <p className="text-gray-700 leading-relaxed">{buku.deskripsi}</p>
                            </div>
                        )}

                        {/* Informasi Pengajuan */}
                        <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-lg">
                            <h4 className="font-medium text-gray-800 mb-2 flex items-center">
                                <FaUser className="text-yellow-600 mr-2" />
                                Informasi Pengajuan
                            </h4>
                            <p className="text-sm text-gray-700">
                                Diajukan oleh: <strong>{buku.created_by}</strong><br />
                                Tanggal: {new Date(buku.created_at).toLocaleDateString('id-ID')}
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 pt-4">
                            <button
                                onClick={handleVerify}
                                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg flex items-center justify-center text-sm transition"
                            >
                                <FaCheckCircle className="mr-2" /> Setujui
                            </button>
                            <button
                                onClick={handleReject}
                                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg flex items-center justify-center text-sm transition"
                            >
                                <FaTimesCircle className="mr-2" /> Tolak
                            </button>
                        </div>
                    </div>
                </div>

                {/* Footer Note */}
                <div className="mt-8 text-center text-sm text-gray-500">
                    Pastikan data buku sesuai sebelum melakukan verifikasi.
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
