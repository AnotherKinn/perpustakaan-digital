import ApplicationLogo from "@/Components/ApplicationLogo";
import { Link } from "@inertiajs/react";

export default function DashboardSiswaLayout({}) {
    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="flex items-center justify-between px-4 py-6">
                <div className="flex items-center gap-2">
                    <ApplicationLogo />
                    <span className="font-semibold">Perpustakaan Digital</span>
                </div>

                <div className="hidden md:flex gap-6">
                    <Link href={"/siswa/dashboard"} value={"Dashboard"} />
                    <Link href={"/siswa/dashboard"} value={"Dashboard"} />
                    <Link href={"/siswa/dashboard"} value={"Dashboard"} />
                </div>
            </nav>
        </div>
    );
}
