import { useEffect } from "react";
import { router, usePage } from "@inertiajs/react";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

export default function useRealtimeNotification() {
    const { auth } = usePage().props as any;
    const user = auth?.user;

    useEffect(() => {
        if (!user) return;

        /* ================================
         * PETUGAS — PUBLIC CHANNEL
         * ================================ */
        if (user.role === "petugas") {
            console.log("👂 Listening petugas.notifikasi");

            window.Echo.channel("petugas.notifikasi").listen(
                ".peminjaman.diajukan",
                (e: any) => {
                    console.log("🔔 PEMINJAMAN DIAJUKAN", e);

                    Swal.fire({
                        toast: true,
                        position: "top-end",
                        icon: "info",
                        title: `Peminjaman baru dari ${e.nama_siswa}`,
                        showConfirmButton: false,
                        timer: 4000,
                        timerProgressBar: true,
                    });

                    router.reload({
                        only: ["notifications", "notification_count"],
                    });
                },
            );

            return () => {
                window.Echo.leave("petugas.notifikasi");
            };
        }

        /* ================================
         * SISWA — PRIVATE CHANNEL
         * ================================ */
        if (user.role === "siswa") {
            const channelName = `siswa.${user.id}.notifikasi`;

            console.log("👂 Listening private:", channelName);

            window.Echo.private(channelName)
                .listen(".peminjaman.disetujui", (e: any) => {
                    console.log("✅ PEMINJAMAN DISETUJUI", e);

                    Swal.fire({
                        toast: true,
                        position: "top-end",
                        icon: "success",
                        title: `Peminjaman buku ${e.judul_buku} telah disetujui`,
                        showConfirmButton: false,
                        timer: 4000,
                        timerProgressBar: true,
                    });

                    router.reload({
                        only: ["notifications", "notification_count"],
                    });
                })
                .listen(".peminjaman.ditolak", (e: any) => {
                    console.log("❌ PEMINJAMAN DITOLAK", e);

                    Swal.fire({
                        toast: true,
                        position: "top-end",
                        icon: "error",
                        title: `Peminjaman ${e.judul_buku} telah ditolak`,
                        showConfirmButton: false,
                        timer: 4000,
                        timerProgressBar: true,
                    });

                    router.reload({
                        only: ["notifications", "notification_count"],
                    });
                })
                .listen(".pengembalian.dikonfirmasi", (e: any) => {
                    console.log("📦 PENGEMBALIAN DIKONFIRMASI", e);

                    Swal.fire({
                        toast: true,
                        position: "top-end",
                        icon: "success",
                        title: `Buku ${e.judul_buku} telah dikembalikan`,
                        showConfirmButton: false,
                        timer: 4000,
                        timerProgressBar: true,
                    });
                    router.reload({
                        only: ["notifications", "notification_count"],
                    });
                });

            return () => {
                window.Echo.leave(channelName);
            };
        }

        /* ================================
         * ADMIN — PUBLIC / PRIVATE (OPSIONAL)
         * ================================ */
        if (user.role === "admin") {
            console.log("👂 Listening admin.notifikasi");

            window.Echo.channel("admin.notifikasi").listen(
                ".peminjaman.diproses",
                (e: any) => {
                    console.log("📊 ADMIN EVENT", e);

                    toast("Ada aktivitas peminjaman baru", {
                        icon: "📢",
                    });

                    router.reload({
                        only: ["notifications", "notification_count"],
                    });
                },
            );

            return () => {
                window.Echo.leave("admin.notifikasi");
            };
        }
    }, [user]);
}
