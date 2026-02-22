import { formatDate } from "@/utils/getFormatDate";
import { Head, Link } from "@inertiajs/react";
import { FaArrowLeft } from "react-icons/fa";

import PeminjamanDisetujuiDetail from "./NotificationDetail/PeminjamanDisetujuiDetail";
import PeminjamanDitolakDetail from "./NotificationDetail/PeminjamanDitolakDetail";
// import DefaultDetail from "./NotificationDetail/DefaultDetail";

type Props = {
    notification: any;
};


export default function Show({ notification }: Props) {
    const renderDetail = () => {
        switch (notification.kode_template) {
            case "PEMINJAMAN_DISETUJUI":
                return <PeminjamanDisetujuiDetail notification={notification} />;

            case "PEMINJAMAN_DITOLAK":
                return <PeminjamanDitolakDetail notification={notification} />;
        }
    };

    return (
        <>
            <Head title="Detail Notifikasi" />

            <div className="min-h-screen bg-gray-50">

                {/* 🔷 HERO SIGNATURE */}
                <div className="bg-gradient-to-r from-[#002A8C] to-[#4C0182] text-white px-6 py-8 rounded-b-3xl shadow-md">
                    <div className="max-w-4xl mx-auto flex items-center gap-4">
                        <Link
                            href={route("notifikasi.index")}
                            className="p-2 bg-white/20 rounded-xl hover:bg-white/30 transition"
                        >
                            <FaArrowLeft />
                        </Link>

                        <div>
                            <h1 className="text-2xl font-bold">
                                Detail Notifikasi
                            </h1>
                            <p className="text-sm opacity-80">
                                Informasi lengkap terkait aktivitas perpustakaan Anda
                            </p>
                        </div>
                    </div>
                </div>

                {/* CONTENT */}
                <div className="max-w-4xl mx-auto px-6 mt-10 pb-10">
                    <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 space-y-5">

                        {/* Title & Date */}
                        <div className="space-y-2">
                            <h2 className="text-xl font-semibold text-gray-800">
                                {notification.judul}
                            </h2>

                            <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[#002A8C]/10 text-[#002A8C]">
                                {formatDate(notification.created_at)}
                            </span>
                        </div>

                        {/* Modular Content */}
                        {renderDetail()}

                        {/* Action Button */}
                        {notification.action_url && (
                            <div className="pt-4">
                                <Link
                                    href={notification.action_url}
                                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#002A8C] text-white font-semibold hover:opacity-90 transition shadow"
                                >
                                    Lihat Detail
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
