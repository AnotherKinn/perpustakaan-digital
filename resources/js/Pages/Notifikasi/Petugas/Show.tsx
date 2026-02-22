import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { formatDate } from "@/utils/getFormatDate";
import { Head, Link, router } from "@inertiajs/react";
import { FaBell, FaUserGraduate, FaBook, FaClock, FaTrash } from "react-icons/fa";

export default function Show({ notification }: any) {

    const handleDelete = () => {
        if (confirm("Yakin ingin menghapus notifikasi ini?")) {
            router.delete(route("notifikasi.destroy", notification.id));
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Detail Notifikasi" />

            <div className="py-6 px-4 sm:px-6 lg:px-8 space-y-6">

                {/* 🔷 HERO SECTION */}
                <div className="bg-gradient-to-r from-[#002A8C] to-[#4C0182] rounded-2xl p-6 text-white shadow-md flex items-center gap-4">
                    <div className="bg-white/20 p-4 rounded-xl">
                        <FaBell className="text-2xl" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-semibold">
                            Detail Notifikasi
                        </h1>
                        <p className="text-sm text-white/80">
                            Informasi lengkap permintaan peminjaman
                        </p>
                    </div>
                </div>

                {/* 📦 CARD DETAIL */}
                <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 space-y-6">

                    {/* Judul */}
                    <div>
                        <h2 className="text-xl font-semibold text-[#002A8C]">
                            {notification.judul ?? "Permintaan Peminjaman Buku"}
                        </h2>
                        <p className="text-gray-600 mt-2">
                            {notification.pesan}
                        </p>
                    </div>

                    {/* Divider */}
                    <div className="border-t pt-6 grid md:grid-cols-2 gap-6 text-sm">

                        <div className="space-y-3">
                            <p className="flex items-center gap-2">
                                <FaUserGraduate className="text-[#4C0182]" />
                                <span className="font-medium">
                                    Nama Siswa:
                                </span>
                                {notification.data.nama_siswa}
                            </p>

                            <p className="flex items-center gap-2">
                                <FaBook className="text-[#002A8C]" />
                                <span className="font-medium">
                                    Judul Buku:
                                </span>
                                {notification.data.judul_buku}
                            </p>

                            <p className="flex items-center gap-2">
                                <FaClock className="text-gray-500" />
                                <span className="font-medium">
                                    Tanggal:
                                </span>
                                {formatDate(notification.created_at)}
                            </p>

                            <p>
                                <span className="font-medium">
                                    ID Peminjaman:
                                </span>{" "}
                                {notification.data.peminjaman_id}
                            </p>
                        </div>
                    </div>

                    {/* ACTION BUTTON */}
                    <div className="flex flex-wrap gap-3 pt-6 border-t">

                        {notification.action_url && (
                            <Link
                                href={notification.action_url}
                                className="bg-[#002A8C] hover:bg-[#001f66] text-white px-5 py-2 rounded-xl transition shadow-md"
                            >
                                Lihat Detail Peminjaman
                            </Link>
                        )}

                        <button
                            onClick={handleDelete}
                            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl transition shadow-md"
                        >
                            <FaTrash />
                            Hapus Notifikasi
                        </button>

                        {/* <Link
                            href={route("notifikasi.index")}
                            className="px-5 py-2 rounded-xl border border-gray-300 hover:bg-gray-100 transition"
                        >
                            Kembali
                        </Link> */}
                    </div>
                </div>

                {/* Footer kecil */}
                <div className="text-center text-sm text-gray-400">
                    E-Pustaka • Sistem Manajemen Perpustakaan Digital
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
