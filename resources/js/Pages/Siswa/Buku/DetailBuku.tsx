// resources/js/Pages/Siswa/Buku/Show.tsx
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";
import {
    FaBook,
    FaStar,
    FaTag,
    FaClock,
    FaHeart,
    FaArrowRight,
    FaCheckCircle,
    FaExclamationTriangle,
    FaUser,
} from "react-icons/fa";
import DashboardFooter from "@/Components/Footer";
import Footer from "@/Components/Footer";

type Category = {
    id: number;
    nama_kategori: string;
};

type Buku = {
    id: number;
    judul: string;
    cover: string;
    penulis: string;
    tahun_terbit: string;
    isbn: string;
    kategori_id: number;
    kategori: Category;
    deskripsi: string;
    rating: number;
    stok: number;
};

type BukuProps = {
    book: Buku;
};
export default function BookDetail({ book }: BukuProps) {
    console.log("Gambar buku", book.cover);

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Detail Buku
                </h2>
            }
        >
            <Head title={book.judul} />

            <div className="py-6 px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 shadow-md flex items-center space-x-3">
                    <FaBook className="text-blue-600 text-2xl" />
                    <h1 className="text-2xl font-bold text-gray-800">
                        {book.judul}
                    </h1>
                </div>

                {/* Book Detail Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                    {/* Cover Image */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                            <img
                                src={
                                    book.cover
                                        ? `/storage/${book.cover}`
                                        : "https://via.placeholder.com/300x450/CCCCCC/FFFFFF?text=No+Cover"
                                }
                                alt={book.judul}
                                className="w-full h-auto object-cover"
                            />
                            {book.rating && book.rating >= 4.5 && (
                                <div className="mt-3 px-3 py-1 bg-orange-500 text-white text-xs rounded-full w-fit mx-auto">
                                    Populer
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Book Info */}
                    <div className="lg:col-span-2 space-y-6">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800">
                                {book.judul}
                            </h2>
                            <p className="text-lg text-gray-600">
                                oleh {book.penulis}
                            </p>
                        </div>

                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span className="flex items-center">
                                <FaTag className="mr-1" />{" "}
                                {book.kategori.nama_kategori}
                            </span>
                            <span className="flex items-center">
                                <FaClock className="mr-1" /> {book.tahun_terbit}
                            </span>
                            <span className="flex items-center">
                                <FaStar className="text-yellow-500 mr-1" />{" "}
                                {book.rating}
                            </span>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-lg">
                            <h3 className="font-semibold text-gray-800 mb-2">
                                Deskripsi
                            </h3>
                            <p className="text-gray-700 leading-relaxed">
                                {book.deskripsi}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-white p-4 rounded-lg border">
                                <h4 className="font-medium text-gray-800 mb-1">
                                    ISBN
                                </h4>
                                <p className="text-gray-600">{book.isbn}</p>
                            </div>
                            <div className="bg-white p-4 rounded-lg border">
                                <h4 className="font-medium text-gray-800 mb-1">
                                    Stok Tersedia
                                </h4>
                                <p className="text-gray-600">
                                    {book.stok} eksemplar
                                </p>
                            </div>
                        </div>

                        {/* Pinjam Button */}
                        {/* Pinjam Button */}
                        <div className="pt-4">
                            {book.stok > 0 ? (
                                <Link
                                    href={route("siswa.peminjaman.create", {
                                        buku: book.id,
                                    })}
                                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition text-center block"
                                >
                                    Pinjam Buku Sekarang
                                </Link>
                            ) : (
                                <div className="w-full p-4 bg-red-50 border border-red-200 rounded-lg text-center">
                                    <FaExclamationTriangle className="inline text-red-500 mr-2" />
                                    <span className="text-red-700 font-medium">
                                        Buku sedang tidak tersedia
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Borrowed By Section (jika ada yang meminjam) */}
                {/* {book.borrowedBy.length > 0 && (
                    <div className="mb-8 bg-white rounded-xl shadow-lg p-6">
                        <h3 className="font-semibold text-lg text-gray-800 mb-4">Dipinjam Oleh</h3>
                        <div className="space-y-3">
                            {book.borrowedBy.map((borrower, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <div className="flex items-center space-x-3">
                                        <div className="bg-blue-100 p-2 rounded-full">
                                            <FaUser className="text-blue-600" />
                                        </div>
                                        <span className="font-medium text-gray-800">{borrower.name}</span>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-gray-600">Jatuh tempo</p>
                                        <p className="text-sm font-medium text-gray-800">{borrower.dueDate}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )} */}

                {/* Related Books (optional) */}
                <div className="mb-8">
                    <h3 className="font-semibold text-lg text-gray-800 mb-4">
                        Buku Serupa
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {[
                            {
                                title: "Sang Pemimpi",
                                author: "Andrea Hirata",
                                category: "Fiksi",
                                rating: 4.7,
                            },
                            {
                                title: "Cinta Brontosaurus",
                                author: "Raditya Dika",
                                category: "Fiksi",
                                rating: 4.5,
                            },
                            {
                                title: "Filosofi Teras",
                                author: "Henry Manampiring",
                                category: "Self Improvement",
                                rating: 4.9,
                            },
                        ].map((related, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
                            >
                                <div className="relative h-40 bg-gradient-to-br from-cyan-200 to-pink-200 flex items-center justify-center">
                                    <div className="text-purple-600 text-4xl">
                                        📘
                                    </div>
                                </div>
                                <div className="p-4 space-y-2">
                                    <h4 className="font-semibold text-gray-800 line-clamp-1">
                                        {related.title}
                                    </h4>
                                    <p className="text-sm text-gray-600">
                                        {related.author}
                                    </p>
                                    <div className="flex justify-between items-center pt-2">
                                        <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                                            {related.category}
                                        </span>
                                        <span className="text-sm font-medium text-yellow-500">
                                            ⭐ {related.rating}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Footer Note */}
                <div className="mt-8 text-center text-sm text-gray-500">
                    Jangan lupa kembalikan buku tepat waktu untuk menjaga
                    ketersediaan bagi teman-teman lain.
                </div>
            </div>

            {/* Footer Component */}
            <Footer />
        </AuthenticatedLayout>
    );
}
