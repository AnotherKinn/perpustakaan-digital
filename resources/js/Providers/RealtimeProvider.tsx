import { useEffect } from "react";
import { usePage, router } from "@inertiajs/react";
import toast, { Toaster } from "react-hot-toast";

export default function RealtimeProvider({ children }: { children: React.ReactNode }) {
    const { auth } = usePage().props as any;
    const user = auth?.user;

    useEffect(() => {
        if (!user || !window.Echo) return;

        // === PETUGAS ===
        if (user.role === "petugas") {
            window.Echo
                .channel("petugas.notifikasi")
                .listen(".peminjaman.diajukan", (e: any) => {
                    toast.success(
                        `Siswa ${e.siswa_nama} mengajukan peminjaman buku ${e.buku_judul}`
                    );

                    // optional: reload props tertentu
                    // router.reload({ only: ["notifications"] });
                });
        }

        return () => {
            window.Echo.leave("petugas.notifikasi");
        };
    }, [user]);

    return (
        <>
            {children}
            <Toaster position="top-right" />
        </>
    );
}
