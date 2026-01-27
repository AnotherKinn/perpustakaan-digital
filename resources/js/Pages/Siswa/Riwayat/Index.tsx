// resources/js/Pages/Siswa/RiwayatPeminjaman.tsx
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import {
    FaBook,
    FaCheckCircle,
    FaClock,
    FaExclamationTriangle,
    FaHistory,
    FaCalendarAlt,
    FaStar,
    FaInfoCircle,
    FaTimes,
    FaFileAlt,
} from "react-icons/fa";
import DashboardFooter from "@/Components/Footer";
import { useState } from "react";
import { formatStatus } from "@/utils/formatStatus";

type Buku = {
    id: number;
    peminjaman_id: number;
    penulis: string;
    judul: string;
    cover: string | null; // ✅ tambahkan
    tanggal_pinjam: string;
    tanggal_jatuh_tempo: string;
    tanggal_kembali: string | null;
    status: string;
    jumlah: number;
    rating: number;
    // Data peminjam
    nama: string;
    username: string;
    kelas: string;
};

type BookProps = {
    books: Buku[];
};

export default function RiwayatPeminjaman({ books }: BookProps) {
    // State untuk modal ulasan
    const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
    const [selectedBook, setSelectedBook] = useState<Buku | null>(null);
    const [rating, setRating] = useState(0);
    const [ulasan, setUlasan] = useState("");

    // State untuk modal bukti
    const [isProofModalOpen, setIsProofModalOpen] = useState(false);
    const [selectedProofBook, setSelectedProofBook] = useState<Buku | null>(
        null,
    );

    const getStatusConfig = (status: string) => {
        if (status === "terlambat") {
            return {
                badgeClass: "bg-red-100 text-red-800",
                icon: <FaExclamationTriangle className="text-red-500" />,
                border: "border-l-4 border-red-500",
            };
        } else if (status === "dikembalikan") {
            return {
                badgeClass: "bg-green-100 text-green-800",
                icon: <FaCheckCircle className="text-green-500" />,
                border: "border-l-4 border-green-500",
            };
        } else if (status === "dipinjam") {
            return {
                badgeClass: "bg-blue-100 text-blue-800",
                icon: <FaClock className="text-blue-500" />,
                border: "border-l-4 border-blue-500",
            };
        } else if (status === "menunggu_validasi") {
            return {
                badgeClass: "bg-yellow-100 text-yellow-800",
                icon: <FaClock className="text-yellow-500" />,
                border: "border-l-4 border-yellow-500",
            };
        } else {
            return {
                badgeClass: "bg-gray-100 text-gray-800",
                icon: <FaBook className="text-gray-500" />,
                border: "border-l-4 border-gray-300",
            };
        }
    };

    // Cek apakah buku sudah bisa diulas
    const canReview = (book: Buku) => {
        return book.tanggal_kembali !== null;
    };

    // === MODAL Ulasan ===
    const openReviewModal = (book: Buku) => {
        setSelectedBook(book);
        setRating(book.rating || 0);
        setUlasan("");
        setIsReviewModalOpen(true);
    };

    const closeReviewModal = () => {
        setIsReviewModalOpen(false);
        setSelectedBook(null);
        setRating(0);
        setUlasan("");
    };

    const handleSubmitReview = () => {
        if (!selectedBook || rating === 0) return;

        const formData = new FormData();
        formData.append("peminjaman_id", selectedBook.peminjaman_id.toString());
        formData.append("rating", rating.toString());
        formData.append("ulasan", ulasan);

        router.post(route("siswa.ulasan.store"), formData, {
            forceFormData: true,
            onSuccess: () => {
                closeReviewModal();
            },
        });
    };

    // === MODAL Bukti Peminjaman ===
    const openProofModal = (book: Buku) => {
        setSelectedProofBook(book);
        setIsProofModalOpen(true);
    };

    const closeProofModal = () => {
        setIsProofModalOpen(false);
        setSelectedProofBook(null);
    };

    // Format tanggal
    const formatDate = (dateString: string): string => {
        const date = new Date(dateString);
        return date.toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Riwayat Peminjaman
                </h2>
            }
        >
            <Head title="Riwayat Peminjaman" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="mb-6 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 shadow-md flex items-center space-x-3">
                    <FaHistory className="text-purple-600 text-2xl" />
                    <h1 className="text-2xl font-bold text-gray-800">
                        Riwayat Peminjaman
                    </h1>
                </div>

                {/* Info Card */}
                <div className="mb-6 bg-white rounded-xl shadow-lg p-4 border-l-4 border-purple-500">
                    <p className="text-gray-700">
                        Berikut adalah daftar buku yang pernah atau sedang kamu
                        pinjam dari perpustakaan.
                    </p>
                </div>

                {/* History List */}
                <div className="space-y-5">
                    {books.map((item) => {
                        const config = getStatusConfig(item.status);
                        return (
                            <div
                                key={item.id}
                                className={`bg-white rounded-xl shadow-md p-5 ${config.border} hover:shadow-lg transition`}
                            >
                                <div className="flex flex-col md:flex-row gap-4">
                                    {/* Icon */}
                                    <div className="flex-shrink-0 bg-gray-50 p-3 rounded-full">
                                        {config.icon}
                                    </div>

                                    {/* Book Info */}
                                    <div className="flex-1">
                                        <h3 className="font-bold text-lg text-gray-800">
                                            {item.judul}
                                        </h3>
                                        <p className="text-sm text-gray-600">
                                            oleh {item.penulis}
                                        </p>

                                        <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                                            <div className="flex flex-col">
                                                <div className="flex">
                                                    <FaCalendarAlt className="text-gray-500 mr-1" />
                                                    <span className="text-gray-700">
                                                        Pinjam:{" "}
                                                        {formatDate(
                                                            item.tanggal_pinjam,
                                                        )}
                                                    </span>
                                                </div>
                                                <div className="flex">
                                                    <FaCalendarAlt className="text-gray-500 mr-1" />
                                                    <span className="text-gray-700">
                                                        Jatuh Tempo:{" "}
                                                        {formatDate(
                                                            item.tanggal_jatuh_tempo,
                                                        )}
                                                    </span>
                                                </div>
                                            </div>
                                            {item.tanggal_kembali && (
                                                <div className="flex items-center col-span-2">
                                                    <FaCheckCircle className="text-green-500 mr-1" />
                                                    <span className="text-gray-700">
                                                        Dikembalikan:{" "}
                                                        {formatDate(
                                                            item.tanggal_kembali,
                                                        )}
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Status Badge */}
                                        <div className="mt-3">
                                            <span
                                                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${config.badgeClass}`}
                                            >
                                                {formatStatus(item.status)}
                                            </span>
                                        </div>

                                        {/* Aksi Dinamis */}
                                        <div className="mt-3 flex flex-wrap gap-2">
                                            {item.status ===
                                            "menunggu_validasi" ? (
                                                <button
                                                    onClick={() =>
                                                        openProofModal(item)
                                                    }
                                                    className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition flex items-center"
                                                >
                                                    <FaFileAlt className="mr-1" />{" "}
                                                    Lihat Bukti
                                                </button>
                                            ) : canReview(item) ? (
                                                item.rating > 0 ? (
                                                    <div className="flex items-center">
                                                        <span className="text-sm text-gray-600 mr-2">
                                                            Ratingmu:
                                                        </span>
                                                        <div className="flex">
                                                            {[...Array(5)].map(
                                                                (_, i) => (
                                                                    <FaStar
                                                                        key={i}
                                                                        className={`text-sm ${
                                                                            i <
                                                                            item.rating!
                                                                                ? "text-yellow-500"
                                                                                : "text-gray-300"
                                                                        }`}
                                                                    />
                                                                ),
                                                            )}
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <button
                                                        onClick={() =>
                                                            openReviewModal(
                                                                item,
                                                            )
                                                        }
                                                        className="px-3 py-1 bg-yellow-600 text-white text-sm rounded-lg hover:bg-yellow-700 transition"
                                                    >
                                                        Beri Ulasan
                                                    </button>
                                                )
                                            ) : (
                                                <span className="text-sm text-gray-600">
                                                    Aksi tidak tersedia.
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Empty State */}
                {books.length === 0 && (
                    <div className="text-center py-12 bg-gray-50 rounded-xl">
                        <FaHistory className="mx-auto text-gray-400 text-4xl mb-3" />
                        <p className="text-gray-600">
                            Belum ada riwayat peminjaman.
                        </p>
                        <button className="mt-3 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                            Lihat Katalog Buku
                        </button>
                    </div>
                )}

                {/* Footer Note */}
                <div className="mt-8 text-center text-sm text-gray-500">
                    Riwayat peminjaman ini mencerminkan tanggung jawabmu dalam
                    memanfaatkan fasilitas perpustakaan.
                </div>
            </div>

            {/* === MODAL Ulasan === */}
            {isReviewModalOpen && selectedBook && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-lg w-full max-w-md">
                        <div className="flex items-center justify-between p-5 border-b">
                            <h3 className="text-lg font-bold text-gray-800">
                                Beri Ulasan
                            </h3>
                            <button
                                onClick={closeReviewModal}
                                className="text-gray-500 hover:text-gray-700"
                            >
                                <FaTimes />
                            </button>
                        </div>
                        <div className="p-5">
                            <div className="mb-4">
                                <h4 className="font-medium text-gray-800">
                                    {selectedBook.judul}
                                </h4>
                                <p className="text-sm text-gray-600">
                                    oleh {selectedBook.penulis}
                                </p>
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Rating *
                                </label>
                                <div className="flex">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setRating(star)}
                                            className="text-2xl focus:outline-none"
                                        >
                                            <FaStar
                                                className={
                                                    star <= rating
                                                        ? "text-yellow-500"
                                                        : "text-gray-300"
                                                }
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Ulasan (Opsional)
                                </label>
                                <textarea
                                    value={ulasan}
                                    onChange={(e) => setUlasan(e.target.value)}
                                    placeholder="Ceritakan pengalamanmu membaca buku ini..."
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                                    rows={3}
                                />
                            </div>
                        </div>
                        <div className="flex gap-3 p-5 border-t">
                            <button
                                onClick={closeReviewModal}
                                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                            >
                                Batal
                            </button>
                            <button
                                onClick={handleSubmitReview}
                                disabled={rating === 0}
                                className={`flex-1 px-4 py-2 rounded-lg ${
                                    rating === 0
                                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                        : "bg-yellow-600 text-white hover:bg-yellow-700"
                                }`}
                            >
                                Kirim Ulasan
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* === MODAL Bukti Peminjaman === */}
            {isProofModalOpen && selectedProofBook && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-lg w-full max-w-md">
                        <div className="flex items-center justify-between p-5 border-b">
                            <h3 className="text-lg font-bold text-gray-800">
                                Bukti Peminjaman
                            </h3>
                            <button
                                onClick={closeProofModal}
                                className="text-gray-500 hover:text-gray-700"
                            >
                                <FaTimes />
                            </button>
                        </div>

                        <div className="p-5">
                            {/* Cover Buku */}
                            {/* <div className="mb-4 flex justify-center">
                                {selectedProofBook.cover ? (
                                    <img
                                        src={`/storage/${selectedProofBook.cover}`}
                                        alt={selectedProofBook.judul}
                                        className="w-32 h-44 object-cover rounded-lg shadow"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src =
                                                "https://via.placeholder.com/128x176/CCCCCC/FFFFFF?text=No+Cover";
                                        }}
                                    />
                                ) : (
                                    <div className="w-32 h-44 bg-gray-200 rounded-lg flex items-center justify-center">
                                        <FaBook className="text-gray-500 text-3xl" />
                                    </div>
                                )}
                            </div> */}

                            {/* Info Buku */}
                            <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                                <h4 className="font-bold text-gray-800">
                                    {selectedProofBook.judul}
                                </h4>
                                <p className="text-sm text-gray-600">
                                    oleh {selectedProofBook.penulis}
                                </p>
                            </div>

                            {/* Data Peminjam */}
                            <div className="mb-4 p-3 bg-purple-50 rounded-lg">
                                <h5 className="font-semibold text-purple-800 mb-2">
                                    Data Peminjam
                                </h5>
                                <div className="space-y-1 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">
                                            Nama:
                                        </span>
                                        <span className="font-medium">
                                            {selectedProofBook.nama}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">
                                            NISN:
                                        </span>
                                        <span className="font-medium">
                                            {selectedProofBook.username}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">
                                            Kelas:
                                        </span>
                                        <span className="font-medium">
                                            {selectedProofBook.kelas}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Detail Peminjaman */}
                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">
                                        ID Peminjaman:
                                    </span>
                                    <span className="font-medium">
                                        #{selectedProofBook.peminjaman_id}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">
                                        Jumlah Buku:
                                    </span>
                                    <span className="font-medium">
                                        {selectedProofBook.jumlah} eksemplar
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">
                                        Tanggal Pinjam:
                                    </span>
                                    <span className="font-medium">
                                        {formatDate(
                                            selectedProofBook.tanggal_pinjam,
                                        )}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">
                                        Jatuh Tempo:
                                    </span>
                                    <span className="font-medium">
                                        {formatDate(
                                            selectedProofBook.tanggal_jatuh_tempo,
                                        )}
                                    </span>
                                </div>
                                <div className="flex justify-between pt-2 border-t">
                                    <span className="text-gray-800 font-medium">
                                        Status:
                                    </span>
                                    <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">
                                        Menunggu Validasi
                                    </span>
                                </div>
                            </div>

                            <div className="mt-4 p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
                                <p className="text-xs text-gray-700">
                                    <strong>Catatan:</strong> Permintaan
                                    peminjaman ini sedang dalam proses validasi
                                    oleh petugas. Harap tunggu konfirmasi lebih
                                    lanjut.
                                </p>
                            </div>
                        </div>

                        {/* Footer Modal - Dua Tombol */}
                        <div className="p-5 border-t flex gap-3">
                            <button
                                onClick={() =>
                                    window.open(
                                        route(
                                            "siswa.bukti-peminjaman.download",
                                            selectedProofBook.peminjaman_id,
                                        ),
                                        "_blank",
                                    )
                                }
                                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center"
                            >
                                <FaFileAlt className="mr-2" /> Download PDF
                            </button>
                            <button
                                onClick={closeProofModal}
                                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                            >
                                Tutup
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Footer */}
            <DashboardFooter />
        </AuthenticatedLayout>
    );
}
