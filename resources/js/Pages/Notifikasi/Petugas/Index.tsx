import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { formatDate } from "@/utils/getFormatDate";
import { Head, Link, router } from "@inertiajs/react";
import { useEffect } from "react";
import {
    FaBell,
    FaBook,
    FaUserGraduate,
    FaClock,
} from "react-icons/fa";

export default function Index({ notifications }: any) {
    useEffect(() => {
        if (!window.Echo) return;

        window.Echo.channel("petugas.notifikasi").listen(
            ".peminjaman.diajukan",
            () => {
                router.reload({ only: ["notifications"] });
            },
        );

        return () => {
            window.Echo.leave("petugas.notifikasi");
        };
    }, []);

    const unreadCount = notifications.filter(
        (n: any) => !n.read_at,
    ).length;

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Notifikasi Petugas
                </h2>
            }
        >
            <Head title="Notifikasi Petugas" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">

                {/* 🔷 HERO HEADER */}
                <div
                    className="mb-6 rounded-2xl p-6 shadow-md flex justify-between items-center"
                    style={{
                        background:
                            "linear-gradient(90deg, #002A8C, #4C0182)",
                    }}
                >
                    <div className="flex items-center gap-4 text-white">
                        <FaBell className="text-3xl hidden md:block" />
                        <div>
                            <h1 className="text-2xl font-bold">
                                Pusat Notifikasi
                            </h1>
                            <p className="text-sm opacity-80">
                                Monitoring notifikasi petugas
                            </p>
                        </div>
                    </div>

                    {/* <div className="text-white text-right">
                        <p className="text-sm opacity-80">
                            Belum Dibaca
                        </p>
                        <p className="text-2xl font-bold">
                            {unreadCount}
                        </p>
                    </div> */}
                </div>

                {/* 📊 STAT CARD */}
                <div className="grid md:grid-cols-1 gap-6 mb-6 shadow-lg">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-[#002A8C]">
                        <p className="text-sm font-bold text-[#4C0182] uppercase">
                            Total Notifikasi
                        </p>
                        <p className="text-3xl font-bold text-[#4C0182] mt-1">
                            {notifications.length}
                        </p>
                    </div>

                    {/* <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-[#002A8C]">
                        <p className="text-sm font-bold text-[#4C0182] uppercase">
                            Belum Dibaca
                        </p>
                        <p className="text-3xl font-bold text-red-600 mt-1">
                            {unreadCount}
                        </p>
                    </div> */}
                </div>

                {/* 📋 LIST NOTIFICATION */}
                <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                    {notifications.length === 0 && (
                        <div className="p-6 text-center text-gray-500">
                            Tidak ada notifikasi terbaru
                        </div>
                    )}

                    <div className="divide-y">
                        {notifications.map((notification: any) => {
                            const isUnread = !notification.read_at;

                            return (
                                <Link
                                    key={notification.id}
                                    href={route(
                                        "notifikasi.show",
                                        notification.id,
                                    )}
                                    className={`block p-5 transition ${
                                        isUnread
                                            ? "bg-blue-50 hover:bg-blue-100"
                                            : "hover:bg-gray-50"
                                    }`}
                                >
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
                                                <FaBook className="text-[#002A8C]" />
                                                {notification.data.message ??
                                                    "Pengajuan Peminjaman"}
                                            </h2>

                                            <p className="text-sm text-gray-600 mt-1">
                                                <FaUserGraduate className="inline mr-1 text-[#4C0182]" />
                                                <strong>
                                                    {
                                                        notification.data
                                                            .nama_siswa
                                                    }
                                                </strong>{" "}
                                                mengajukan buku{" "}
                                                <strong>
                                                    {
                                                        notification.data
                                                            .judul_buku
                                                    }
                                                </strong>
                                            </p>

                                            <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                                                <FaClock />
                                                {
                                                    formatDate(
                                                        notification.created_at,
                                                    )
                                                }
                                            </p>
                                        </div>

                                        {isUnread && (
                                            <span className="px-2 py-1 text-xs font-semibold bg-[#002A8C] text-white rounded-full">
                                                Baru
                                            </span>
                                        )}
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>

                <div className="mt-8 text-center text-sm text-gray-400">
                    Sistem Manajemen Perpustakaan Digital • Role Petugas
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
