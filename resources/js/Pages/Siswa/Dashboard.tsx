// resources/js/Pages/Siswa/Dashboard.tsx
import Footer from "@/Components/Footer";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import {
    FaBook,
    FaChartLine,
    FaMedal,
    FaCheckCircle,
} from "react-icons/fa";

// resources/js/Pages/Siswa/Dashboard.tsx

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
    icon: "FaBook" | "FaCheckCircle"; // ✅ sesuaikan dengan string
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
    icon: "FaBook" | "FaCheckCircle";
};

type DashboardProps = {
    user: User;
    activeLoan: CurrentLoan[];
    weeklyRanking: WeeklyRanking[];
    otherActivities: OtherActivity[];
};

export default function Dashboard({ user, activeLoan, otherActivities, weeklyRanking }: DashboardProps) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Dashboard Siswa
                </h2>
            }
        >
            <Head title="Dashboard Siswa" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">
                {/* === HERO SECTION === */}
                <div className="mb-8 bg-gradient-to-r from-sky-400 to-white rounded-xl p-6 shadow-lg overflow-hidden relative">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                        {/* Text Content */}
                        <div className="md:w-1/2 space-y-4">
                            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 leading-tight">
                                Selamat Datang, {user.nama} di Perpustakaan{" "}
                                <span className="text-blue-600">Digital</span>
                            </h1>

                            <p className="text-lg text-gray-700 font-medium">
                                Akses pengetahuan tanpa batas dalam satu
                                platform.
                            </p>

                            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                                Dashboard ini dirancang untuk memudahkan siswa
                                dan guru dalam
                                <span className="font-semibold text-gray-700">
                                    {" "}
                                    mencari, membaca, dan mengelola buku
                                    digital{" "}
                                </span>
                                secara efisien. Semua koleksi tersedia secara
                                online dan dapat diakses kapan saja.
                            </p>

                            {/* Informasi singkat / highlight */}
                            <div className="flex flex-wrap gap-4 text-sm text-gray-600 pt-2">
                                <span className="bg-white/70 px-3 py-1 rounded-full shadow-sm">
                                    📚 Koleksi Buku Lengkap
                                </span>
                                <span className="bg-white/70 px-3 py-1 rounded-full shadow-sm">
                                    ⚡ Akses Cepat
                                </span>
                                <span className="bg-white/70 px-3 py-1 rounded-full shadow-sm">
                                    🖥️ Berbasis Web
                                </span>
                            </div>

                            {/* Search Bar (Opsional) */}
                            {/* <div className="relative mt-4">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                    type="text"
                    placeholder="Cari judul, penulis, atau kategori..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
            </div> */}
                        </div>

                        {/* Hero Image */}
                        <div className="md:w-1/2 flex justify-center border-0">
                            <img
                                src="https://demo.assets.templately.com/demo/elementor/20/2024/03/55fc2160-elearary-img01.png"
                                alt="Ilustrasi perpustakaan digital"
                                className="max-w-full h-auto rounded-lg"
                            />
                        </div>
                    </div>
                </div>

                {/* Loan Status Card */}
                {/* <div className="mb-8 bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
                    <div className="flex items-center mb-4">
                        <FaClipboardList className="text-blue-500 mr-3 text-xl" />
                        <h3 className="font-semibold text-lg text-gray-800">
                            Status Peminjaman
                        </h3>
                    </div>
                    <div className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg">
                    </div>
                </div> */}

                <div className="mb-8">
                    <div className="flex items-center mb-4">
                        <FaBook className="text-blue-600 mr-3 text-xl" />
                        <h3 className="font-semibold text-lg text-gray-800">
                            Aktivitas Meminjam Buku
                        </h3>
                    </div>
                    <div className="space-y-4">
                        {activeLoan.length > 0 ? (
                            activeLoan.map((loan: CurrentLoan) => {
                                const isBorrowed =
                                    loan.status === "Sedang Dipinjam";
                                const icon =
                                    loan.icon === "FaBook" ? (
                                        <FaBook className="text-blue-500" />
                                    ) : (
                                        <FaCheckCircle className="text-green-500" />
                                    );

                                return (
                                    <div
                                        key={loan.id}
                                        className={`rounded-lg p-4 flex items-center space-x-4 transition
                            ${
                                isBorrowed
                                    ? "bg-orange-100 hover:bg-orange-200 border border-orange-200"
                                    : "bg-green-100 hover:bg-green-200 border border-green-200"
                            }`}
                                    >
                                        <div
                                            className={`${isBorrowed ? "bg-orange-100" : "bg-green-100"} p-2 rounded-full`}
                                        >
                                            {icon}
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-medium text-gray-800">
                                                {loan.judul}
                                            </h4>
                                            <p
                                                className={`text-sm font-medium ${isBorrowed ? "text-orange-700" : "text-green-700"}`}
                                            >
                                                {loan.status}
                                            </p>
                                            <span
                                                className={`inline-block mt-1 px-2 py-1 text-xs rounded-full ${
                                                    isBorrowed
                                                        ? "bg-orange-100 text-orange-800"
                                                        : "bg-green-100 text-green-800"
                                                }`}
                                            >
                                                {loan.points}
                                            </span>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs text-gray-500">
                                                Jatuh tempo
                                            </p>
                                            <p className="text-sm font-medium text-gray-700">
                                                {new Date(
                                                    loan.dueDate,
                                                ).toLocaleDateString("id-ID")}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="text-center py-8 bg-gray-50 rounded-lg">
                                <FaBook className="mx-auto text-gray-400 text-4xl mb-3" />
                                <p className="text-gray-600">
                                    Belum ada aktivitas peminjaman.
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Weekly Ranking */}
                <div className="mb-8 bg-white rounded-xl shadow-lg p-6">
                    <div className="flex items-center mb-4">
                        <FaChartLine className="text-indigo-600 mr-3 text-xl" />
                        <h3 className="font-semibold text-lg text-gray-800">
                            Peringkat Mingguan
                        </h3>
                    </div>
                    <div className="space-y-3">
                        <div className="text-sm font-medium text-indigo-700 mb-2">
                            Daftar Peminjam Terbanyak Minggu Ini
                        </div>
                        {weeklyRanking.length > 0 ? (
                            weeklyRanking.map((rank, index) => (
                                <div
                                    key={index}
                                    className={`flex items-center justify-between p-3 rounded-lg ${
                                        index === 0
                                            ? "bg-yellow-100 border border-yellow-300"
                                            : "bg-gray-50"
                                    }`}
                                >
                                    <div className="flex items-center space-x-3">
                                        <span
                                            className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold ${
                                                index === 0
                                                    ? "bg-yellow-500 text-white"
                                                    : index === 1
                                                      ? "bg-gray-300 text-gray-800"
                                                      : "bg-gray-200 text-gray-700"
                                            }`}
                                        >
                                            {index + 1}
                                        </span>
                                        <span className="font-medium text-gray-800">
                                            {rank.name}
                                        </span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <FaBook className="text-gray-500" />
                                        <span className="text-sm text-gray-600">
                                            {rank.books} Buku
                                        </span>
                                        <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                            {rank.points} Point
                                        </span>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-gray-600 text-center py-4">
                                Belum ada data peringkat minggu ini.
                            </p>
                        )}
                    </div>
                </div>

                {/* Other Activities */}
                <div className="mb-8">
                    <div className="flex items-center mb-4">
                        <FaMedal className="text-orange-600 mr-3 text-xl" />
                        <h3 className="font-semibold text-lg text-gray-800">
                            Aktivitas Lainnya (Sanksi)
                        </h3>
                    </div>
                    <div className="space-y-4">
                        {otherActivities.length > 0 ? (
                            otherActivities.map((activity: OtherActivity, index) => {
                                const icon =
                                    activity.icon === "FaBook" ? (
                                        <FaBook className="text-blue-500" />
                                    ) : (
                                        <FaCheckCircle className="text-green-500" />
                                    );
                                return (
                                    <div
                                        key={index}
                                        className="bg-gray-50 rounded-lg p-4 flex items-center space-x-4 hover:bg-gray-100 transition"
                                    >
                                        <div className="bg-white p-2 rounded-full">
                                            {icon}
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-medium text-gray-800">
                                                {activity.title}
                                            </h4>
                                            <p className="text-sm text-gray-600">
                                                {activity.description}
                                            </p>
                                            <span className="inline-block mt-1 px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full">
                                                {activity.points}
                                            </span>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="text-center py-8 bg-gray-50 rounded-lg">
                                <FaMedal className="mx-auto text-gray-400 text-4xl mb-3" />
                                <p className="text-gray-600">
                                    Tidak ada aktivitas sanksi.
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer Note */}
                <div className="mt-8 text-center text-sm text-gray-500">
                    Selalu kembalikan buku tepat waktu agar terhindar dari
                    sanksi.
                </div>

                <Footer />
            </div>
        </AuthenticatedLayout>
    );
}
