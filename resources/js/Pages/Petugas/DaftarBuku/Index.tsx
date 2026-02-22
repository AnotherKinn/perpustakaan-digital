import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router, usePage } from "@inertiajs/react";
import { useEffect, useState } from "react";
import {
    FaBook,
    FaPlus,
    FaEdit,
    FaTrash,
    FaSearch,
    FaLayerGroup,
    FaBoxes,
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
    status: string;
    cover?: string | null;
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
    filters?: {
        search?: string;
        status?: string;
    };
};

export default function IndexDaftarBukuPetugas({ books, filters }: PageProps) {
    const { flash } = usePage().props as any;

    const [search, setSearch] = useState(filters?.search || "");
    const [status, setStatus] = useState(filters?.status || "semua");

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [books.current_page]);

    const handleSearch = () => {
        router.get(
            route("petugas.data-buku"),
            {
                search,
                status,
            },
            { preserveState: true },
        );
    };

    const handleDelete = (id: number) => {
        if (
            confirm(
                "Yakin ingin menghapus buku ini? Tindakan ini tidak bisa dikembalikan.",
            )
        ) {
            router.delete(route("petugas.data-buku.destroy", id));
        }
    };

    const totalStok = books.data.reduce((acc, item) => acc + item.stok, 0);
    const bukuHabis = books.data.filter((item) => item.stok === 0).length;

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Manajemen Buku
                </h2>
            }
        >
            <Head title="Manajemen Buku" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">
                {/* HEADER */}
                <div
                    className="mb-6 rounded-2xl p-6 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                    style={{
                        background: "linear-gradient(90deg, #002A8C, #4C0182)",
                    }}
                >
                    <div className="flex items-center gap-3 text-white">
                        <FaBook className="hidden md:block text-2xl" />
                        <div>
                            <h1 className="text-2xl font-bold">
                                Manajemen Data Buku
                            </h1>
                            <p className="text-sm opacity-80">
                                Kelola, pantau, dan validasi koleksi buku
                                perpustakaan
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() =>
                            router.get(route("petugas.data-buku.create"))
                        }
                        className="bg-white text-[#002A8C] px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition flex items-center gap-2"
                    >
                        <FaPlus />
                        Tambah Buku
                    </button>
                </div>

                {/* FLASH */}
                {flash?.success && (
                    <div className="mb-6 bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded">
                        {flash.success}
                    </div>
                )}

                {/* STATISTICS */}
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-white p-4 rounded-xl shadow flex items-center gap-4">
                        <FaLayerGroup className="text-[#002A8C] text-2xl" />
                        <div>
                            <p className="text-sm text-gray-500">Total Buku</p>
                            <p className="text-xl font-bold">{books.total}</p>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-xl shadow flex items-center gap-4">
                        <FaBoxes className="text-[#002A8C] text-2xl" />
                        <div>
                            <p className="text-sm text-gray-500">Total Stok</p>
                            <p className="text-xl font-bold">{totalStok}</p>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-xl shadow flex items-center gap-4">
                        <FaBook className="text-[#002A8C] text-2xl" />
                        <div>
                            <p className="text-sm text-gray-500">Buku Habis</p>
                            <p className="text-xl font-bold">{bukuHabis}</p>
                        </div>
                    </div>
                </div>

                {/* SEARCH + FILTER */}
                <div className="bg-white p-4 rounded-xl shadow mb-6 flex flex-col md:flex-row gap-4 items-center">
                    <div className="relative flex-1 w-full">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari judul, penulis, ISBN..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#002A8C] focus:border-transparent"
                        />
                    </div>

                    <div className="flex gap-6 md:gap-4">
                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#002A8C]"
                        >
                            <option value="semua">Semua Status</option>
                            <option value="diajukan">Diajukan</option>
                            <option value="disetujui">Disetujui</option>
                        </select>

                        <button
                            onClick={handleSearch}
                            className="bg-[#002A8C] text-white px-4 py-2 rounded-lg hover:bg-[#001f6b] transition"
                        >
                            Terapkan
                        </button>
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
                                    <th className="px-6 py-3">Judul</th>
                                    <th className="px-6 py-3">Kategori</th>
                                    <th className="px-6 py-3">Stok</th>
                                    <th className="px-6 py-3">Status</th>
                                    <th className="px-6 py-3 text-center">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200">
                                {books.data.map((buku) => (
                                    <tr
                                        key={buku.id}
                                        className="hover:bg-gray-50 transition"
                                    >
                                        <td className="px-6 py-4">
                                            <p className="font-semibold text-gray-800">
                                                {buku.judul}
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                {buku.penulis} •{" "}
                                                {buku.tahun_terbit}
                                            </p>
                                        </td>

                                        <td className="px-6 py-4">
                                            {buku.kategori?.nama_kategori ||
                                                "-"}
                                        </td>

                                        <td className="px-6 py-4">
                                            {buku.stok === 0 ? (
                                                <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-700 font-medium">
                                                    Habis
                                                </span>
                                            ) : (
                                                <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700 font-medium">
                                                    {buku.stok} Eksemplar
                                                </span>
                                            )}
                                        </td>

                                        <td className="px-6 py-4">
                                            {buku.status === "disetujui" ? (
                                                <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700 font-medium">
                                                    Disetujui
                                                </span>
                                            ) : (
                                                <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-700 font-medium">
                                                    Diajukan
                                                </span>
                                            )}
                                        </td>

                                        <td className="px-6 py-4 text-center">
                                            <div className="flex justify-center gap-3">
                                                <button
                                                    onClick={() =>
                                                        router.get(
                                                            route(
                                                                "petugas.data-buku.edit",
                                                                buku.id,
                                                            ),
                                                        )
                                                    }
                                                    className="p-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 transition"
                                                >
                                                    <FaEdit />
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        handleDelete(buku.id)
                                                    }
                                                    className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition"
                                                >
                                                    <FaTrash />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* PAGINATION */}
                {books.last_page > 1 && (
                    <div className="mt-6 flex justify-center">
                        <nav className="inline-flex rounded-md shadow">
                            {books.links.map((link, i) => (
                                <button
                                    key={i}
                                    onClick={() =>
                                        link.url && router.get(link.url)
                                    }
                                    disabled={!link.url}
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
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
            </div>
        </AuthenticatedLayout>
    );
}
