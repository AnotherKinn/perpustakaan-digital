// resources/js/Pages/Admin/DataKategori/Index.tsx

import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router, usePage } from "@inertiajs/react";
import {
    FaTag,
    FaPlus,
    FaEdit,
    FaTrash,
    FaSearch,
} from "react-icons/fa";

type Kategori = {
    id: number;
    nama_kategori: string;
};

type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: Array<{ url: string | null; label: string; active: boolean }>;
};

type PageProps = {
    categories: Paginated<Kategori>;
};

export default function IndexDataKategori({ categories }: PageProps) {
    const { flash } = usePage().props as any;

    const handleDelete = (id: number) => {
        if (
            confirm(
                "Yakin ingin menghapus kategori ini? Tindakan ini tidak dapat dibatalkan."
            )
        ) {
            router.delete(route("admin.data-kategori.destroy", id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Manajemen Data Kategori
                </h2>
            }
        >
            <Head title="Manajemen Data Kategori" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">

                {/* HEADER GRADIENT */}
                <div
                    className="mb-6 rounded-2xl p-6 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                    style={{
                        background: "linear-gradient(90deg, #002A8C, #4C0182)",
                    }}
                >
                    <div className="flex items-center gap-4 text-white">
                        <FaTag className="text-3xl hidden md:block" />
                        <div>
                            <h1 className="text-2xl font-bold">
                                Manajemen Kategori Buku
                            </h1>
                            <p className="text-sm opacity-80">
                                Kelola kategori untuk pengelompokan dan pencarian buku yang lebih terstruktur.
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() =>
                            router.get(route("admin.data-kategori.create"))
                        }
                        className="bg-white text-[#002A8C] px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition flex items-center gap-2"
                    >
                        <FaPlus />
                        Tambah Kategori
                    </button>
                </div>

                {/* FLASH MESSAGE */}
                {flash?.success && (
                    <div className="mb-6 bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded">
                        {flash.success}
                    </div>
                )}

                {/* STATISTICS */}
                <div className="grid md:grid-cols-1 gap-6 mb-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition border-l-4 border-[#002A8C]">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-bold text-[#4C0182] uppercase tracking-wide">
                                    Total Kategori
                                </p>
                                <p className="text-3xl font-bold text-[#4C0182] mt-1">
                                    {categories.total}
                                </p>
                            </div>
                            <FaTag className="text-3xl text-[#002A8C]" />
                        </div>
                    </div>
                </div>

                {/* SEARCH BAR */}
                <div className="bg-white p-4 rounded-xl shadow mb-6 flex items-center gap-4">
                    <div className="relative flex-1">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari nama kategori..."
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
                                    <th className="px-6 py-3">Nama Kategori</th>
                                    <th className="px-6 py-3 text-center w-32">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200">
                                {categories.data.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={3}
                                            className="px-6 py-16 text-center text-gray-500"
                                        >
                                            <FaTag className="mx-auto text-5xl mb-4 text-gray-300" />
                                            <p className="mb-4">
                                                Belum ada data kategori.
                                            </p>
                                            <button
                                                onClick={() =>
                                                    router.get(
                                                        route(
                                                            "admin.data-kategori.create"
                                                        )
                                                    )
                                                }
                                                className="bg-[#002A8C] text-white px-4 py-2 rounded-lg hover:bg-[#001f6b] transition"
                                            >
                                                Tambah Kategori Pertama
                                            </button>
                                        </td>
                                    </tr>
                                ) : (
                                    categories.data.map((kategori, index) => (
                                        <tr
                                            key={kategori.id}
                                            className="hover:bg-gray-50 transition"
                                        >
                                            <td className="px-6 py-4 text-sm text-gray-700">
                                                {(categories.current_page - 1) * categories.per_page + index + 1}
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-9 w-9 rounded-full bg-[#002A8C]/10 text-[#002A8C] flex items-center justify-center font-semibold">
                                                        {kategori.nama_kategori
                                                            .charAt(0)
                                                            .toUpperCase()}
                                                    </div>
                                                    <span className="font-medium text-gray-800">
                                                        {kategori.nama_kategori}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-6 py-4 text-center">
                                                <div className="flex justify-center gap-3">
                                                    <button
                                                        onClick={() =>
                                                            router.get(
                                                                route(
                                                                    "admin.data-kategori.edit",
                                                                    kategori.id
                                                                )
                                                            )
                                                        }
                                                        className="p-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 transition"
                                                        title="Edit"
                                                    >
                                                        <FaEdit />
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            handleDelete(
                                                                kategori.id
                                                            )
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

                {/* Pagination */}
                {categories.last_page > 1 && (
                    <div className="mt-6 flex justify-center">
                        <nav className="inline-flex rounded-md shadow">
                            {categories.links.map((link, index) => (
                                <button
                                    key={index}
                                    onClick={() => link.url && router.get(link.url)}
                                    disabled={!link.url}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                    className={`px-4 py-2 border text-sm font-medium ${
                                        link.active
                                            ? "bg-[#002A8C] text-white border-[#002A8C]"
                                            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50 disabled:opacity-50"
                                    }`}
                                />
                            ))}
                        </nav>
                    </div>
                )}

                <div className="mt-8 text-center text-sm text-gray-400">
                    Sistem Manajemen Perpustakaan Digital • Role Admin
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
