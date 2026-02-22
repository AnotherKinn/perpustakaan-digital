// resources/js/Pages/Admin/DaftarBuku/Index.tsx

import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router, usePage } from "@inertiajs/react";
import { useEffect, useState } from "react";
import {
    FaBook,
    FaPlus,
    FaEdit,
    FaTrash,
    FaSearch,
    FaTimes,
} from "react-icons/fa";

type Category = {
    id: number;
    nama_kategori: string;
};

type Buku = {
    id: number;
    judul: string;
    penulis: string;
    penerbit: string;
    tahun_terbit: number;
    isbn: string;
    deskripsi: string | null;
    kategori: Category | null;
    stok: number;
    cover: string | null;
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
    books: Paginated<Buku>;
    stats: {
        total: number;
        tersedia: number;
        habis: number;
    };
};

export default function IndexDaftarBuku({ books, stats }: PageProps) {
    const { flash } = usePage().props as any;
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedBook, setSelectedBook] = useState<Buku | null>(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [books.current_page]);

    const handleDelete = (id: number) => {
        if (
            confirm(
                "Yakin ingin menghapus buku ini? Tindakan ini tidak dapat dibatalkan."
            )
        ) {
            router.delete(route("admin.data-buku.destroy", id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Manajemen Data Buku
                </h2>
            }
        >
            <Head title="Manajemen Data Buku" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">

                {/* HEADER GRADIENT */}
                <div
                    className="mb-6 rounded-2xl p-6 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                    style={{
                        background: "linear-gradient(90deg, #002A8C, #4C0182)",
                    }}
                >
                    <div className="flex items-center gap-4 text-white">
                        <FaBook className="text-3xl hidden md:block" />
                        <div>
                            <h1 className="text-2xl font-bold">
                                Manajemen Buku Perpustakaan
                            </h1>
                            <p className="text-sm opacity-80">
                                Kelola koleksi buku dan stok perpustakaan secara terpusat.
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() =>
                            router.get(route("admin.data-buku.create"))
                        }
                        className="bg-white text-[#002A8C] px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition flex items-center gap-2"
                    >
                        <FaPlus />
                        Tambah Buku
                    </button>
                </div>

                {/* FLASH MESSAGE */}
                {flash?.success && (
                    <div className="mb-6 bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded">
                        {flash.success}
                    </div>
                )}

                {/* STATISTICS */}
                <div className="grid md:grid-cols-3 gap-6 mb-6">
                    <StatCard title="Total Buku" value={stats.total} />
                    <StatCard title="Buku Tersedia" value={stats.tersedia} />
                    <StatCard title="Stok Habis" value={stats.habis} />
                </div>

                {/* SEARCH */}
                <div className="bg-white p-4 rounded-xl shadow mb-6 flex items-center gap-4">
                    <div className="relative flex-1">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari judul, penulis, ISBN..."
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
                                <tr className="text-white text-xs uppercase tracking-wider">
                                    <th className="px-6 py-3">No</th>
                                    <th className="px-6 py-3">Judul</th>
                                    <th className="px-6 py-3">Kategori</th>
                                    <th className="px-6 py-3">Stok</th>
                                    <th className="px-6 py-3 text-center">Aksi</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200">
                                {books.data.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="px-6 py-16 text-center text-gray-500"
                                        >
                                            <FaBook className="mx-auto text-5xl mb-4 text-gray-300" />
                                            <p>Belum ada data buku.</p>
                                        </td>
                                    </tr>
                                ) : (
                                    books.data.map((buku, index) => (
                                        <tr key={buku.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 text-sm text-gray-700">
                                                {(books.current_page - 1) *
                                                    books.per_page +
                                                    index +
                                                    1}
                                            </td>

                                            <td className="px-6 py-4 font-medium text-gray-800">
                                                {buku.judul}
                                            </td>

                                            <td className="px-6 py-4">
                                                {buku.kategori ? (
                                                    <span className="px-3 py-1 rounded-full text-xs bg-[#002A8C]/10 text-[#002A8C] font-medium">
                                                        {buku.kategori.nama_kategori}
                                                    </span>
                                                ) : (
                                                    "-"
                                                )}
                                            </td>

                                            <td className="px-6 py-4">
                                                {buku.stok === 0 ? (
                                                    <span className="text-red-600 font-semibold">
                                                        Habis
                                                    </span>
                                                ) : (
                                                    <span className="text-green-600 font-semibold">
                                                        {buku.stok}
                                                    </span>
                                                )}
                                            </td>

                                            <td className="px-6 py-4 text-center">
                                                <div className="flex justify-center gap-3">
                                                    <button
                                                        onClick={() =>
                                                            router.get(
                                                                route(
                                                                    "admin.data-buku.edit",
                                                                    buku.id
                                                                )
                                                            )
                                                        }
                                                        className="p-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600"
                                                    >
                                                        <FaEdit />
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            handleDelete(buku.id)
                                                        }
                                                        className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600"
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

function StatCard({ title, value }: { title: string; value: number }) {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-[#002A8C]">
            <p className="text-sm font-bold text-[#4C0182] uppercase tracking-wide">
                {title}
            </p>
            <p className="text-3xl font-bold text-[#4C0182] mt-1">
                {value}
            </p>
        </div>
    );
}
