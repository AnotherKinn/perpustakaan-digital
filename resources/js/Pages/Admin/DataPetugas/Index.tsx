// resources/js/Pages/Admin/DataPetugas/Index.tsx
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router, usePage } from "@inertiajs/react";
import {
    FaUsers,
    FaPlus,
    FaEdit,
    FaTrash,
    FaSearch,
    FaUserTie,
} from "react-icons/fa";

type DataPetugas = {
    id: number;
    nama: string;
    username: string;
};

type PageProps = {
    petugas: DataPetugas[];
    stats: {
        total: number;
        aktif: number;
        nonaktif: number;
    };
};

export default function IndexDataPetugas({ petugas, stats }: PageProps) {
    const { flash } = usePage().props as any;

    const handleDelete = (id: number) => {
        if (
            confirm(
                "Yakin ingin menghapus petugas ini? Tindakan ini tidak dapat dibatalkan.",
            )
        ) {
            router.delete(route("admin.data-petugas.destroy", id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Manajemen Data Petugas
                </h2>
            }
        >
            <Head title="Manajemen Data Petugas" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">
                {/* HEADER GRADIENT */}
                <div
                    className="mb-6 rounded-2xl p-6 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                    style={{
                        background: "linear-gradient(90deg, #002A8C, #4C0182)",
                    }}
                >
                    <div className="flex items-center gap-4 text-white">
                        <FaUsers className="text-3xl hidden md:block" />
                        <div>
                            <h1 className="text-2xl font-bold">
                                Manajemen Petugas
                            </h1>
                            <p className="text-sm opacity-80">
                                Kelola akun petugas yang bertanggung jawab dalam
                                sistem perpustakaan
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() =>
                            router.get(route("admin.data-petugas.create"))
                        }
                        className="bg-white text-[#002A8C] px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition flex items-center gap-2"
                    >
                        <FaPlus />
                        Tambah Petugas
                    </button>
                </div>

                {/* FLASH MESSAGE */}
                {flash?.success && (
                    <div className="mb-6 bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded">
                        {flash.success}
                    </div>
                )}

                {/* STATISTICS */}
                {/* STATISTICS */}
                <div className="grid md:grid-cols-3 gap-6 mb-6">
                    {/* TOTAL PETUGAS */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition border-l-4 border-[#002A8C]">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-bold text-[#4C0182] uppercase tracking-wide">
                                    Total Petugas
                                </p>
                                <p className="text-3xl font-bold text-[#4C0182] mt-1">
                                    {stats.total}
                                </p>
                            </div>
                            <FaUserTie className="text-3xl text-[#002A8C]" />
                        </div>
                    </div>

                    {/* PETUGAS AKTIF */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition border-l-4 border-[#002A8C]">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-bold text-[#4C0182] uppercase tracking-wide">
                                    Petugas Aktif
                                </p>
                                <p className="text-3xl font-bold text-[#4C0182] mt-1">
                                    {stats.aktif}
                                </p>
                            </div>
                            <FaUsers className="text-3xl text-[#4C0182]" />
                        </div>
                    </div>

                    {/* PETUGAS NONAKTIF */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition border-l-4 border-[#002A8C]">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-bold text-[#4C0182] uppercase tracking-wide">
                                    Petugas Nonaktif
                                </p>
                                <p className="text-3xl font-bold text-[#4C0182] mt-1">
                                    {stats.nonaktif}
                                </p>
                            </div>
                            <FaUsers className="text-3xl text-gray-400" />
                        </div>
                    </div>
                </div>

                {/* SEARCH BAR (UI ONLY) */}
                <div className="bg-white p-4 rounded-xl shadow mb-6 flex items-center gap-4">
                    <div className="relative flex-1">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari nama atau username petugas..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#002A8C] focus:border-transparent"
                        />
                    </div>
                </div>

                {/* TABLE */}
                <div className="bg-white rounded-xl shadow overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead
                                style={{
                                    background:
                                        "linear-gradient(90deg, #002A8C, #4C0182)",
                                }}
                            >
                                <tr className="text-white text-left text-xs uppercase tracking-wider">
                                    <th className="px-6 py-3 w-16">No</th>
                                    <th className="px-6 py-3">Nama Petugas</th>
                                    <th className="px-6 py-3">Username</th>
                                    <th className="px-6 py-3 text-center w-32">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200">
                                {petugas.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="px-6 py-16 text-center text-gray-500"
                                        >
                                            <FaUsers className="mx-auto text-5xl mb-4 text-gray-300" />
                                            <p className="mb-4">
                                                Belum ada data petugas.
                                            </p>
                                            <button
                                                onClick={() =>
                                                    router.get(
                                                        route(
                                                            "admin.data-petugas.create",
                                                        ),
                                                    )
                                                }
                                                className="bg-[#002A8C] text-white px-4 py-2 rounded-lg hover:bg-[#001f6b] transition"
                                            >
                                                Tambah Petugas Pertama
                                            </button>
                                        </td>
                                    </tr>
                                ) : (
                                    petugas.map((p, index) => (
                                        <tr
                                            key={p.id}
                                            className="hover:bg-gray-50 transition"
                                        >
                                            <td className="px-6 py-4 text-sm text-gray-700">
                                                {index + 1}
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-9 w-9 rounded-full bg-[#002A8C]/10 text-[#002A8C] flex items-center justify-center font-semibold">
                                                        {p.nama
                                                            .charAt(0)
                                                            .toUpperCase()}
                                                    </div>
                                                    <span className="font-medium text-gray-800">
                                                        {p.nama}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-6 py-4 text-gray-600">
                                                {p.username}
                                            </td>

                                            <td className="px-6 py-4 text-center">
                                                <div className="flex justify-center gap-3">
                                                    <button
                                                        onClick={() =>
                                                            router.get(
                                                                route(
                                                                    "admin.data-petugas.edit",
                                                                    p.id,
                                                                ),
                                                            )
                                                        }
                                                        className="p-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 transition"
                                                        title="Edit"
                                                    >
                                                        <FaEdit />
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            handleDelete(p.id)
                                                        }
                                                        className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition"
                                                        title="Hapus"
                                                    >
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
                    Sistem Manajemen Perpustakaan Digital • Role Admin
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
