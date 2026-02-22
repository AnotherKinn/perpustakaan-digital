import Authenticated from "@/Layouts/AuthenticatedLayout";
import { formatDate } from "@/utils/getFormatDate";
import { renderPesan } from "@/utils/renderPesan";
import { Head, Link } from "@inertiajs/react";
import { FaArrowLeft, FaBell, FaBookOpen } from "react-icons/fa";

export default function Index({ notifications }: any) {
    const unreadCount = notifications.filter((n: any) => !n.read_at).length;

    return (
        <Authenticated>
            <Head title="Notifikasi Siswa" />

            <div className="py-6 px-4 sm:px-6 lg:px-8 space-y-6">
                {/* 🔷 HERO SECTION */}
                <div className="bg-gradient-to-r from-[#002A8C] to-[#4C0182] rounded-2xl p-6 text-white shadow-md flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <div className="bg-white/20 p-4 rounded-xl">
                            <FaBell className="text-2xl" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-semibold">
                                Pusat Notifikasi
                            </h1>
                            <p className="text-sm text-white/80">
                                Informasi terbaru aktivitas perpustakaan
                            </p>
                        </div>
                    </div>
                </div>

                {/* 📊 STAT CARD */}
                <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 flex justify-between items-center">
                    <div>
                        <p className="text-sm font-semibold text-[#4C0182] uppercase">
                            Total Notifikasi
                        </p>
                        <p className="text-3xl font-bold text-[#002A8C] mt-1">
                            {notifications.length}
                        </p>
                    </div>
                </div>

                {/* 📋 LIST NOTIFICATION */}
                <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                    {notifications.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-16 text-center">
                            <FaBell className="text-4xl text-gray-300 mb-4" />
                            <p className="text-gray-500">
                                Belum ada notifikasi untuk saat ini.
                            </p>
                        </div>
                    ) : (
                        <div className="divide-y">
                            {notifications.map((notif: any) => {
                                const isUnread = !notif.read_at;

                                return (
                                    <Link
                                        key={notif.id}
                                        href={route(
                                            "notifikasi.show",
                                            notif.id,
                                        )}
                                        className={`block p-5 transition ${
                                            isUnread
                                                ? "bg-[#002A8C]/5 hover:bg-[#002A8C]/10"
                                                : "hover:bg-gray-50"
                                        }`}
                                    >
                                        <div className="flex justify-between items-start gap-4">
                                            {/* LEFT */}
                                            <div className="flex gap-4 items-center">
                                                <div
                                                    className={`p-3 rounded-full flex items-center justify-center w-10 h-10 ${
                                                        notif.kode_template ===
                                                        "PEMINJAMAN_DISETUJUI"
                                                            ? "bg-green-200 text-green-600"
                                                            : notif.kode_template ===
                                                                "PEMINJAMAN_DITOLAK"
                                                              ? "bg-red-200 text-red-600"
                                                              : "bg-[#002A8C]/10 text-[#002A8C]"
                                                    }`}
                                                >
                                                    {notif.kode_template ===
                                                    "PEMINJAMAN_DISETUJUI" ? (
                                                        // SVG Checklist
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            className="w-5 h-5"
                                                            fill="none"
                                                            viewBox="0 0 24 24"
                                                            stroke="currentColor"
                                                            strokeWidth={5}
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                d="M5 13l4 4L19 7"
                                                            />
                                                        </svg>
                                                    ) : notif.kode_template ===
                                                      "PEMINJAMAN_DITOLAK" ? (
                                                        // SVG Cross
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            className="w-5 h-5"
                                                            fill="none"
                                                            viewBox="0 0 24 24"
                                                            stroke="currentColor"
                                                            strokeWidth={2}
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                d="M6 18L18 6M6 6l12 12"
                                                            />
                                                        </svg>
                                                    ) : (
                                                        <FaBookOpen />
                                                    )}
                                                </div>

                                                <div>
                                                    <p className="font-semibold text-gray-800">
                                                        {notif.data
                                                            .judul_buku ??
                                                            "Notifikasi"}
                                                    </p>

                                                    <p className="text-sm text-gray-600 mt-1">
                                                        {renderPesan(notif)}
                                                    </p>

                                                    <p className="text-xs text-gray-400 mt-2">
                                                        {formatDate(
                                                            notif.created_at,)}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* RIGHT BADGE */}
                                            {/* {isUnread && (
                                                <span className="text-xs px-3 py-1 rounded-full bg-[#002A8C] text-white font-semibold">
                                                    Baru
                                                </span>
                                            )} */}
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* FOOTER */}
                <div className="text-center text-sm text-gray-400">
                    E-Pustaka • Sistem Manajemen Perpustakaan Digital
                </div>
            </div>
        </Authenticated>
    );
}
