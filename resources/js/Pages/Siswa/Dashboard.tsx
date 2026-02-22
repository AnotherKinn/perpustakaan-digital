import Footer from "@/Components/Footer";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { FaBook, FaChartLine, FaMedal, FaCheckCircle } from "react-icons/fa";

/* ================= TYPES ================= */

type User = {
    nama: string;
    role: string;
};

type CurrentLoan = {
    id: number;
    judul: string;
    status: string;
    points: string;
    dueDate: string;
};

type WeeklyRanking = {
    name: string;
    books: number;
    points: number;
};

type OtherActivity = {
    title: string;
    description: string;
    points: string;
    type: string;
};

type DashboardProps = {
    user: User;
    stats: {
        totalBorrowed: number;
        totalPoint: number;
        hasLate: boolean;
    };
    activeLoan: CurrentLoan[];
    weeklyRanking: WeeklyRanking[];
    otherActivities: OtherActivity[];
};

/* ================= SMALL COMPONENT ================= */

function StatCard({
    title,
    value,
    icon,
    theme,
}: {
    title: string;
    value: string | number;
    icon: React.ReactNode;
    theme: "blue" | "purple";
}) {
    const isPurple = theme === "purple";

    return (
        <div
            className={`rounded-xl shadow-lg p-4 flex items-center gap-4 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]
            ${
                isPurple
                    ? "bg-gradient-to-br from-[#4C0182]/5 to-white border border-[#4C0182]/20"
                    : "bg-gradient-to-br from-[#002A8C]/5 to-white border border-[#002A8C]/20"
            }`}
        >
            <div
                className={`w-14 h-14 flex items-center justify-center rounded-xl text-white shadow-lg
                ${
                    isPurple
                        ? "bg-gradient-to-br from-[#4C0182] to-[#002A8C]"
                        : "bg-gradient-to-br from-[#002A8C] to-[#001f6a]"
                }`}
            >
                {icon}
            </div>
            <div>
                <p className="text-sm font-medium text-gray-600">{title}</p>
                <p className="text-2xl font-bold text-gray-800">{value}</p>
            </div>
        </div>
    );
}

/* ================= PAGE ================= */

export default function Dashboard({
    user,
    activeLoan,
    weeklyRanking,
    otherActivities,
    stats
}: DashboardProps) {
    const nearestDue =
        activeLoan.length > 0
            ? new Date(activeLoan[0].dueDate).toLocaleDateString("id-ID")
            : "-";

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Dashboard Siswa
                </h2>
            }
        >
            <Head title="Dashboard Siswa" />

            <div className="pb-10 space-y-8 mt-4">
                {/* ================= HEADER ================= */}
                <section className="px-4 sm:px-6 lg:px-8">
                    <div className="bg-gradient-to-r from-[#002A8C]/10 to-[#4C0182]/10 rounded-2xl p-6 shadow-sm border border-[#002A8C]/20">
                        <h1 className="text-3xl font-bold bg-gradient-to-r from-[#002A8C] to-[#4C0182] bg-clip-text text-transparent">
                            Selamat Datang, {user.nama}
                        </h1>
                        <p className="text-md text-gray-600 mt-2">
                            Berikut ringkasan aktivitas perpustakaan kamu hari
                            ini
                        </p>
                    </div>
                </section>

                {/* ================= HERO CTA ================= */}
                <section className="px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-2xl bg-white border shadow-lg">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center p-8">
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 leading-tight">
                                    Temukan Buku Favoritmu <br />
                                    di Perpustakaan Digital
                                </h2>

                                <p className="text-gray-600 mt-4 max-w-md">
                                    Jelajahi berbagai koleksi buku fisik dan
                                    e-book untuk menunjang pembelajaran dan
                                    meningkatkan literasi kamu.
                                </p>

                                <div className="mt-6">
                                    <a
                                        href={route("siswa.daftar-buku")}
                                        className="inline-flex items-center px-6 py-3 rounded-xl bg-[#002A8C] text-white font-semibold hover:bg-[#001f6a] transition shadow"
                                    >
                                        Pinjam Buku Sekarang
                                    </a>
                                </div>
                            </div>

                            <div className="flex justify-center md:justify-end">
                                <img
                                    src="/assets/hero-image.png"
                                    alt="Ilustrasi Buku"
                                    className="w-full max-w-sm"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* ================= STAT CARDS ================= */}
                <section className="px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <StatCard
                            title="Buku Dipinjam"
                            value={stats.totalBorrowed}
                            icon={<FaBook size={24} />}
                            theme="blue"
                        />

                        <StatCard
                            title="Jatuh Tempo Terdekat"
                            value={nearestDue}
                            icon={<FaChartLine size={24} />}
                            theme="blue"
                        />

                        <StatCard
                            title="Total Point"
                            value={stats.totalPoint}
                            icon={<FaMedal size={24} />}
                            theme="purple"
                        />

                        <StatCard
                            title="Status"
                            value={stats.hasLate ? "Perlu Perhatian" : "Aman"}
                            icon={<FaCheckCircle size={24} />}
                            theme="blue"
                        />
                    </div>
                </section>

                {/* ================= ACTIVE LOAN ================= */}
                <section className="px-4 sm:px-6 lg:px-8">
                    <div className="bg-gradient-to-br from-white to-[#002A8C]/5 rounded-2xl shadow-xl border border-[#002A8C]/20 p-6">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">
                            Pinjaman Aktif
                        </h3>

                        {activeLoan.length > 0 ? (
                            <div className="space-y-4">
                                {activeLoan.map((loan) => {
                                    const isBorrowed =
                                        loan.status === "Sedang Dipinjam";

                                    return (
                                        <div
                                            key={loan.id}
                                            className={`p-4 rounded-xl border-2 flex justify-between items-center transition-all duration-300 hover:shadow-lg ${
                                                isBorrowed
                                                    ? "bg-gradient-to-r from-[#002A8C]/5 to-white border-[#002A8C]/30 hover:border-[#002A8C]"
                                                    : "bg-gradient-to-r from-[#4C0182]/5 to-white border-[#4C0182]/30 hover:border-[#4C0182]"
                                            }`}
                                        >
                                            <div>
                                                <p className="font-bold text-gray-900 text-lg">
                                                    {loan.judul}
                                                </p>
                                                <p className="text-sm text-gray-600 mt-1">
                                                    {loan.status}
                                                </p>
                                                <span className="inline-block mt-2 text-xs px-3 py-1.5 rounded-full bg-gradient-to-r from-[#002A8C]/10 to-[#002A8C]/20 text-[#002A8C] font-semibold shadow-sm">
                                                    {loan.points}
                                                </span>
                                            </div>
                                            <div className="text-sm text-gray-600 text-right">
                                                <p className="font-medium text-gray-500">
                                                    Jatuh Tempo
                                                </p>
                                                <p className="font-bold text-gray-800 text-lg">
                                                    {new Date(
                                                        loan.dueDate,
                                                    ).toLocaleDateString(
                                                        "id-ID",
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <p className="text-gray-500 text-center py-8">
                                Tidak ada pinjaman aktif.
                            </p>
                        )}
                    </div>
                </section>

                {/* ================= WEEKLY RANKING ================= */}
                <section className="px-4 sm:px-6 lg:px-8">
                    <div className="bg-gradient-to-br from-white to-[#4C0182]/5 rounded-2xl shadow-xl border border-[#4C0182]/20 p-6">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">
                            Peringkat Mingguan
                        </h3>

                        {weeklyRanking.length > 0 ? (
                            <div className="space-y-3">
                                {weeklyRanking.map((rank, index) => (
                                    <div
                                        key={index}
                                        className="flex justify-between items-center p-4 rounded-xl bg-gradient-to-r from-white to-[#002A8C]/5 border border-[#002A8C]/20 transition-all duration-300 hover:shadow-md"
                                    >
                                        <span className="font-bold text-lg">
                                            #{index + 1} {rank.name}
                                        </span>
                                        <span className="text-sm font-semibold text-gray-700 bg-[#002A8C]/10 text-[#002A8C] px-3 py-1.5 rounded-full">
                                            {rank.books} Buku · {rank.points} Pt
                                        </span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500">
                                Belum ada peringkat minggu ini.
                            </p>
                        )}
                    </div>
                </section>

                {/* ================= OTHER ACTIVITY ================= */}
                <section className="px-4 sm:px-6 lg:px-8">
                    <div className="bg-gradient-to-br from-white to-[#002A8C]/5 rounded-2xl shadow-xl border border-[#002A8C]/20 p-6">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">
                            Aktivitas Lainnya
                        </h3>

                        {otherActivities.length > 0 ? (
                            <div className="space-y-3">
                                {otherActivities.map((activity, index) => (
                                    <div
                                        key={index}
                                        className="p-4 rounded-xl bg-gradient-to-r from-[#002A8C]/5 to-white border border-[#002A8C]/20 transition-all duration-300 hover:shadow-md hover:border-[#002A8C]/40"
                                    >
                                        <p className="font-bold text-gray-900 text-lg">
                                            {activity.title}
                                        </p>
                                        <p className="text-sm text-gray-600 mt-1">
                                            {activity.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500">
                                Tidak ada aktivitas tambahan.
                            </p>
                        )}
                    </div>
                </section>
            </div>

            <Footer />
        </AuthenticatedLayout>
    );
}
