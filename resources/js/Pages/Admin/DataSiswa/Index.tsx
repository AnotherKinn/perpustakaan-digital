import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import {
    FaUsers,
    FaSearch,
    FaEdit,
    FaTrash,
    FaFileExport,
    FaStar,
} from "react-icons/fa";

type DataSiswa = {
    id: number;
    nama: string;
    username: string;
    kelas: string;
    jurusan: string;
    walikelas: string;
    point: number;
    nomor_telepon: string;
    jenis_kelamin: string;
};

type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    total: number;
};

type Props = {
    siswa: Paginated<DataSiswa>;
};

export default function DataSiswa({ siswa }: Props) {
    const handleExport = () => {
        window.location.href = route("admin.data-siswa.export");
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Manajemen Data Siswa
                </h2>
            }
        >
            <Head title="Manajemen Data Siswa" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">

                {/* 🔷 HERO HEADER */}
                <div
                    className="mb-6 rounded-2xl p-6 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                    style={{
                        background:
                            "linear-gradient(90deg, #002A8C, #4C0182)",
                    }}
                >
                    <div className="flex items-center gap-4 text-white">
                        <FaUsers className="text-3xl hidden md:block" />
                        <div>
                            <h1 className="text-2xl font-bold">
                                Manajemen Siswa
                            </h1>
                            <p className="text-sm opacity-80">
                                Monitoring dan pengelolaan data siswa aktif
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={handleExport}
                        className="bg-white text-[#002A8C] px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition flex items-center gap-2"
                    >
                        <FaFileExport />
                        Export Data
                    </button>
                </div>

                {/* 📊 STATISTICS */}
                <div className="grid md:grid-cols-3 gap-6 mb-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition border-l-4 border-[#002A8C]">
                        <p className="text-sm font-bold text-[#4C0182] uppercase tracking-wide">
                            Total Siswa
                        </p>
                        <p className="text-3xl font-bold text-[#4C0182] mt-1">
                            {siswa.total}
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition border-l-4 border-[#002A8C]">
                        <p className="text-sm font-bold text-[#4C0182] uppercase tracking-wide">
                            Siswa Berprestasi (≥100 Point)
                        </p>
                        <p className="text-3xl font-bold text-[#4C0182] mt-1">
                            {siswa.data.filter(s => s.point >= 100).length}
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition border-l-4 border-[#002A8C]">
                        <p className="text-sm font-bold text-[#4C0182] uppercase tracking-wide">
                            Rata-rata Point
                        </p>
                        <p className="text-3xl font-bold text-[#4C0182] mt-1">
                            {siswa.data.length > 0
                                ? Math.round(
                                      siswa.data.reduce(
                                          (a, b) => a + b.point,
                                          0,
                                      ) / siswa.data.length,
                                  )
                                : 0}
                        </p>
                    </div>
                </div>

                {/* 🔍 SEARCH */}
                <div className="bg-white p-4 rounded-2xl shadow-md mb-6 flex items-center gap-4">
                    <div className="relative flex-1">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari nama, NISN, kelas..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#002A8C] focus:border-transparent"
                        />
                    </div>
                </div>

                {/* 📋 TABLE */}
                <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead
                                style={{
                                    background:
                                        "linear-gradient(90deg, #002A8C, #4C0182)",
                                }}
                            >
                                <tr className="text-white text-xs uppercase tracking-wider">
                                    <th className="px-6 py-3">No</th>
                                    <th className="px-6 py-3">Nama</th>
                                    <th className="px-6 py-3">NISN</th>
                                    <th className="px-6 py-3">Kelas</th>
                                    <th className="px-6 py-3">Jurusan</th>
                                    <th className="px-6 py-3">Point</th>
                                    <th className="px-6 py-3 text-center">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200">
                                {siswa.data.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="px-6 py-16 text-center text-gray-500"
                                        >
                                            <FaUsers className="mx-auto text-5xl mb-4 text-gray-300" />
                                            Belum ada data siswa.
                                        </td>
                                    </tr>
                                ) : (
                                    siswa.data.map((s, index) => (
                                        <tr
                                            key={s.id}
                                            className="hover:bg-gray-50 transition"
                                        >
                                            <td className="px-6 py-4 text-sm">
                                                {index + 1}
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-9 w-9 rounded-full bg-[#002A8C]/10 text-[#002A8C] flex items-center justify-center font-semibold">
                                                        {s.nama.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <div className="font-medium text-gray-800">
                                                            {s.nama}
                                                        </div>
                                                        <div className="text-xs text-gray-500">
                                                            {s.jenis_kelamin}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-6 py-4 text-gray-600">
                                                {s.username}
                                            </td>

                                            <td className="px-6 py-4 text-gray-600">
                                                {s.kelas}
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="px-2 py-1 text-xs rounded-full bg-[#002A8C]/10 text-[#002A8C] font-medium">
                                                    {s.jurusan}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="px-2 py-1 text-xs rounded-full bg-[#4C0182]/10 text-[#4C0182] font-semibold flex items-center gap-1 w-fit">
                                                    <FaStar className="text-xs" />
                                                    {s.point}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4 text-center">
                                                <div className="flex justify-center gap-3">
                                                    <button className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition">
                                                        <FaTrash />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="mt-8 text-center text-sm text-gray-400">
                    E-Pustaka • Role Admin
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
