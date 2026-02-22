import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import {
    FaBook,
    FaCheckCircle,
    FaTimesCircle,
    FaUser,
    FaCalendarAlt,
} from "react-icons/fa";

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
    const handleVerify = () => {
        if (confirm("Yakin ingin menyetujui buku ini?")) {
            router.post(route("admin.verifikasi-buku.verify", buku.id));
        }
    };

    const handleReject = () => {
        if (confirm("Yakin ingin menolak buku ini?")) {
            router.post(route("admin.verifikasi-buku.reject", buku.id));
        }
    };

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Detail Verifikasi Buku
                </h2>
            }
        >
            <Head title={`Verifikasi: ${buku.judul}`} />

            <div className="py-6 px-6 max-w-6xl mx-auto">
                {/* HERO */}
                <div className="bg-gradient-to-r from-[#002A8C] to-[#4C0182] rounded-2xl p-5 shadow-md text-white mb-6">
                    <h1 className="text-xl font-semibold">
                        Verifikasi Pengajuan Buku
                    </h1>
                    <p className="text-white/80 text-sm mt-1">
                        Pastikan data sesuai sebelum menyetujui atau menolak.
                    </p>
                </div>

                {/* MAIN CARD */}
                <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Cover */}
                        <div>
                            <div className="w-full max-w-[260px] rounded-xl overflow-hidden shadow-sm border border-gray-100">
                                {buku.cover ? (
                                    <img
                                        src={`/storage/${buku.cover}`}
                                        className="w-full object-cover"
                                    />
                                ) : (
                                    <div className="h-80 flex items-center justify-center bg-gray-100">
                                        <FaBook className="text-gray-300 text-5xl" />
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Detail Info */}
                        <div className="lg:col-span-2 space-y-5">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-800">
                                    {buku.judul}
                                </h2>
                                <p className="text-gray-600">
                                    oleh {buku.penulis}
                                </p>
                            </div>

                            {/* Meta Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                <div className="bg-gray-50 rounded-xl p-4">
                                    <p className="text-gray-500 text-xs">
                                        Penerbit
                                    </p>
                                    <p className="font-medium text-gray-800">
                                        {buku.penerbit}
                                    </p>
                                </div>

                                <div className="bg-gray-50 rounded-xl p-4">
                                    <p className="text-gray-500 text-xs">
                                        Tahun Terbit
                                    </p>
                                    <p className="font-medium text-gray-800">
                                        {buku.tahun_terbit}
                                    </p>
                                </div>

                                <div className="bg-gray-50 rounded-xl p-4">
                                    <p className="text-gray-500 text-xs">
                                        ISBN
                                    </p>
                                    <p className="font-medium text-gray-800">
                                        {buku.isbn}
                                    </p>
                                </div>

                                <div className="bg-gray-50 rounded-xl p-4">
                                    <p className="text-gray-500 text-xs">
                                        Stok
                                    </p>
                                    <p className="font-medium text-gray-800">
                                        {buku.stok} Eksemplar
                                    </p>
                                </div>
                            </div>

                            {/* Kategori */}
                            <div>
                                <span className="bg-[#002A8C]/10 text-[#002A8C] text-xs px-3 py-1 rounded-full font-medium">
                                    {buku.kategori}
                                </span>
                            </div>

                            {/* Deskripsi */}
                            {buku.deskripsi && (
                                <div className="bg-gray-50 rounded-xl p-4">
                                    <p className="text-gray-500 text-xs mb-2">
                                        Deskripsi
                                    </p>
                                    <p className="text-gray-700 text-sm leading-relaxed">
                                        {buku.deskripsi}
                                    </p>
                                </div>
                            )}

                            {/* Informasi Pengajuan */}
                            <div className="bg-[#002A8C]/5 border border-[#002A8C]/20 rounded-xl p-4">
                                <p className="text-sm text-gray-700 flex items-center mb-1">
                                    <FaUser className="mr-2 text-[#002A8C]" />
                                    Diajukan oleh{" "}
                                    <strong className="ml-1">
                                        {buku.created_by}
                                    </strong>
                                </p>
                                <p className="text-sm text-gray-700 flex items-center">
                                    <FaCalendarAlt className="mr-2 text-[#4C0182]" />
                                    {formatDate(buku.created_at)}
                                </p>
                            </div>

                            {/* ACTION SECTION */}
                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                <button
                                    onClick={handleReject}
                                    className="flex-1 bg-[#4C0182] hover:bg-[#3A0066] text-white py-2.5 rounded-xl text-sm font-medium transition"
                                >
                                    <FaTimesCircle className="inline mr-2" />
                                    Tolak Buku
                                </button>

                                <button
                                    onClick={handleVerify}
                                    className="flex-1 bg-[#002A8C] hover:bg-[#001F66] text-white py-2.5 rounded-xl text-sm font-medium transition"
                                >
                                    <FaCheckCircle className="inline mr-2" />
                                    Setujui Buku
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-6 text-center text-xs text-gray-400">
                    Keputusan verifikasi akan mempengaruhi ketersediaan buku di
                    sistem.
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
