import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import { useState } from "react";
import {
    FaBook,
    FaCalendarAlt,
    FaCheckCircle,
    FaClock,
    FaExclamationTriangle,
    FaInfoCircle,
    FaTimes,
} from "react-icons/fa";
import DashboardFooter from "@/Components/Footer";

/* ================= TYPES ================= */

type Buku = {
    id: number;
    judul: string;
    penulis: string;
    tanggal_pinjam: string;
    tanggal_jatuh_tempo: string;
    status: string;
    jumlah: number;
};

type BooksProps = {
    books?: Buku[];
};

/* ================= PAGE ================= */

export default function BukuSaya({ books }: BooksProps) {
    const bookList = Array.isArray(books) ? books : [];

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedBook, setSelectedBook] = useState<Buku | null>(null);
    const [newDueDate, setNewDueDate] = useState("");
    const [error, setError] = useState("");

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;
    const totalPages = Math.ceil(bookList.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentBooks = bookList.slice(
        startIndex,
        startIndex + itemsPerPage,
    );

    /* ================= STATUS CONFIG ================= */

    const getStatusConfig = (status: string) => {
        switch (status) {
            case "menunggu_validasi":
                return {
                    badge:
                        "bg-[#4C0182]/10 text-[#4C0182] border border-[#4C0182]/20",
                    icon: <FaInfoCircle className="text-[#4C0182]" />,
                };
            case "dipinjam":
                return {
                    badge:
                        "bg-[#002A8C]/10 text-[#002A8C] border border-[#002A8C]/20",
                    icon: <FaClock className="text-[#002A8C]" />,
                };
            case "overdue":
                return {
                    badge:
                        "bg-red-100 text-red-700 border border-red-200",
                    icon: (
                        <FaExclamationTriangle className="text-red-600" />
                    ),
                };
            case "completed":
                return {
                    badge:
                        "bg-[#002A8C]/10 text-[#002A8C] border border-[#002A8C]/20",
                    icon: <FaCheckCircle className="text-[#002A8C]" />,
                };
            default:
                return {
                    badge:
                        "bg-gray-100 text-gray-600 border border-gray-200",
                    icon: <FaBook className="text-gray-500" />,
                };
        }
    };

    const formatDate = (date: string) =>
        date
            ? new Date(date).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
              })
            : "-";

    const formatStatus = (status: string) =>
        ({
            menunggu_validasi: "Menunggu Validasi",
            dipinjam: "Dipinjam",
            overdue: "Terlambat",
            completed: "Selesai",
        }[status] || status);

    /* ================= MODAL ================= */

    const openExtendModal = (book: Buku) => {
        setSelectedBook(book);
        const nextWeek = new Date();
        nextWeek.setDate(nextWeek.getDate() + 7);
        setNewDueDate(nextWeek.toISOString().split("T")[0]);
        setError("");
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedBook(null);
        setNewDueDate("");
        setError("");
    };

    const handleSaveExtension = () => {
        if (!selectedBook) return;

        if (!newDueDate) {
            setError("Tanggal pengembalian wajib diisi.");
            return;
        }

        router.post(
            route("siswa.perpanjang-peminjaman"),
            {
                peminjaman_id: selectedBook.id,
                tanggal_jatuh_tempo: newDueDate,
            },
            {
                onSuccess: closeModal,
                onError: (errors) =>
                    setError(
                        errors.tanggal_jatuh_tempo_baru ||
                            "Terjadi kesalahan.",
                    ),
            },
        );
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Buku Saya
                </h2>
            }
        >
            <Head title="Buku Saya" />

            <div className="py-6 px-4 sm:px-6 lg:px-8 space-y-8">

                {/* ================= HERO HEADER ================= */}
                <div className="bg-gradient-to-r from-[#002A8C] to-[#4C0182] text-white rounded-2xl p-6 shadow-lg">
                    <div className="flex items-center gap-4">
                        <div className="bg-white/20 p-3 rounded-xl">
                            <FaBook className="text-2xl" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold">
                                Buku Sedang Dipinjam
                            </h1>
                            <p className="text-white/90 text-sm">
                                Kelola dan pantau status peminjaman buku kamu
                            </p>
                        </div>
                    </div>
                </div>

                {/* ================= GRID ================= */}
                {currentBooks.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {currentBooks.map((book) => {
                            const status = getStatusConfig(book.status);

                            return (
                                <div
                                    key={book.id}
                                    className="bg-white rounded-2xl border border-gray-100 shadow-md hover:shadow-lg transition p-6 flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="flex items-center justify-between mb-4">
                                            <span
                                                className={`text-xs px-3 py-1 rounded-full font-medium ${status.badge}`}
                                            >
                                                {formatStatus(book.status)}
                                            </span>
                                            {status.icon}
                                        </div>

                                        <h3 className="font-bold text-gray-900 text-lg line-clamp-2">
                                            {book.judul}
                                        </h3>
                                        <p className="text-sm text-gray-600 mb-4">
                                            {book.penulis}
                                        </p>

                                        <div className="space-y-2 text-sm text-gray-600">
                                            <div className="flex items-center gap-2">
                                                <FaCalendarAlt className="text-[#002A8C]" />
                                                Dipinjam:{" "}
                                                {formatDate(
                                                    book.tanggal_pinjam,
                                                )}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <FaCalendarAlt className="text-[#4C0182]" />
                                                Jatuh Tempo:{" "}
                                                {formatDate(
                                                    book.tanggal_jatuh_tempo,
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {book.status === "dipinjam" && (
                                        <button
                                            onClick={() =>
                                                openExtendModal(book)
                                            }
                                            className="mt-6 w-full px-4 py-2 text-sm font-semibold bg-[#002A8C] text-white rounded-xl hover:bg-[#001f6a] transition shadow"
                                        >
                                            Perpanjang Peminjaman
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="text-center py-16 bg-[#002A8C]/5 rounded-2xl">
                        <FaInfoCircle className="mx-auto text-4xl text-[#002A8C] mb-3" />
                        <p className="text-gray-600">
                            Tidak ada buku yang sedang dipinjam.
                        </p>
                    </div>
                )}

                {/* ================= PAGINATION ================= */}
                {totalPages > 1 && (
                    <div className="flex justify-center gap-3 pt-6">
                        {Array.from({ length: totalPages }).map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentPage(i + 1)}
                                className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                                    currentPage === i + 1
                                        ? "bg-[#002A8C] text-white shadow"
                                        : "bg-white border border-gray-200 hover:border-[#002A8C]/40"
                                }`}
                            >
                                {i + 1}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* ================= MODAL ================= */}
            {isModalOpen && selectedBook && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">

                        {/* Header */}
                        <div className="bg-gradient-to-r from-[#002A8C] to-[#4C0182] text-white px-6 py-4 flex justify-between items-center">
                            <h3 className="font-bold text-lg">
                                Perpanjang Peminjaman
                            </h3>
                            <button onClick={closeModal}>
                                <FaTimes />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="p-6 space-y-4">
                            <label className="text-sm font-medium text-gray-700">
                                Tanggal Jatuh Tempo Baru
                            </label>
                            <input
                                type="date"
                                value={newDueDate}
                                onChange={(e) =>
                                    setNewDueDate(e.target.value)
                                }
                                className="w-full border border-gray-300 focus:border-[#002A8C] focus:ring-1 focus:ring-[#002A8C] rounded-xl px-3 py-2 outline-none"
                            />
                            {error && (
                                <p className="text-sm text-red-600">
                                    {error}
                                </p>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="flex gap-3 p-6 border-t">
                            <button
                                onClick={closeModal}
                                className="flex-1 border border-gray-300 rounded-xl py-2 hover:bg-gray-50"
                            >
                                Batal
                            </button>
                            <button
                                onClick={handleSaveExtension}
                                className="flex-1 bg-[#002A8C] text-white rounded-xl py-2 hover:bg-[#001f6a] shadow"
                            >
                                Simpan
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <DashboardFooter />
        </AuthenticatedLayout>
    );
}
