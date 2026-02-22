// resources/js/Pages/Siswa/Buku/Index.tsx
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";
import { FaSearch, FaBook, FaStar } from "react-icons/fa";
import Footer from "@/Components/Footer";
import { useState } from "react";

/**
 * Tujuan perbaikan:
 * - Tampilan lebih modern & fokus ke informasi penting
 * - Responsif mobile → desktop
 * - Informasi buku relevan (judul, penulis, kategori, stok, rating)
 */

type Category = {
    id: number;
    nama_kategori: string;
};

type Buku = {
    id: number;
    judul: string;
    cover: string;
    penulis: string;
    rating: number;
    stok: number;
    kategori: Category;
};

type BookProps = {
    books: Buku[];
};

export default function IndexDaftarBuku({ books }: BookProps) {
    const [search, setSearch] = useState("");

    const filteredBooks = books.filter((b) =>
        `${b.judul} ${b.penulis}`.toLowerCase().includes(search.toLowerCase()),
    );

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Katalog Buku
                </h2>
            }
        >
            <Head title="Katalog Buku" />

            <div className="px-4 sm:px-6 lg:px-8 py-6">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Katalog Buku
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Temukan dan pinjam buku favoritmu dari perpustakaan
                    </p>
                </div>

                {/* Search */}
                <div className="mb-8 bg-white rounded-2xl border shadow-sm p-4">
                    <div className="relative">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari judul atau penulis buku..."
                            className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                        />
                    </div>
                </div>

                {/* Grid Buku */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                    {filteredBooks.map((book) => (
                        <div
                            key={book.id}
                            className="group bg-white rounded-2xl border shadow-sm overflow-hidden
transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >
                            {/* Cover */}
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={
                                        book.cover
                                            ? `/storage/${book.cover}`
                                            : "https://via.placeholder.com/300x450/CCCCCC/FFFFFF?text=No+Cover"
                                    }
                                    alt={book.judul}
                                    className="w-full h-full object-cover
                       transition-transform duration-500
                       group-hover:scale-110"
                                />

                                {/* Overlay gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                                {/* Status */}
                                <span
                                    className={`absolute top-3 right-3 text-xs px-3 py-1 rounded-full font-medium ${
                                        book.stok === 0
                                            ? "bg-red-500 text-white"
                                            : "bg-green-500 text-white"
                                    }`}
                                >
                                    {book.stok === 0 ? "Habis" : "Tersedia"}
                                </span>
                            </div>

                            {/* Info */}
                            <div className="p-5 space-y-3">
                                <h3 className="font-semibold text-gray-900 line-clamp-2 text-sm">
                                    {book.judul}
                                </h3>

                                <p className="text-xs text-gray-500">
                                    {book.penulis}
                                </p>

                                <div className="flex items-center justify-between">
                                    <span className="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
                                        {book.kategori.nama_kategori}
                                    </span>

                                    <div className="flex items-center text-sm text-gray-700">
                                        <FaStar className="text-yellow-400 mr-1" />
                                        {book.rating}
                                    </div>
                                </div>

                                {/* CTA */}
                                <Link
                                    href={route(
                                        "siswa.daftar-buku.show",
                                        book.id,
                                    )}
                                    className={`block text-center mt-4 py-2.5 rounded-xl text-sm font-semibold
transition-all duration-300 ${
                                        book.stok === 0
                                            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                            : "bg-blue-600 text-white hover:bg-blue-700"
                                    }`}
                                >
                                    Lihat Detail
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {filteredBooks.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-gray-500">
                            Tidak ada buku yang sesuai dengan pencarian.
                        </p>
                    </div>
                )}

                {/* Footer Note */}
                <div className="mt-10 text-center text-sm text-gray-500">
                    Pilih buku yang tersedia dan mulai pinjam dengan mudah.
                </div>
            </div>

            <Footer />
        </AuthenticatedLayout>
    );
}
