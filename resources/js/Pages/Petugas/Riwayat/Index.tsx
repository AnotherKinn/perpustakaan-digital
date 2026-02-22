// resources/js/Pages/Petugas/RiwayatPeminjaman.tsx
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { formatStatus } from "@/utils/formatStatus";
import { Head, router } from "@inertiajs/react";
import { useState, useRef, useEffect } from "react";
import {
    FaHistory,
    FaBook,
    FaCheckCircle,
    FaExclamationCircle,
    FaFileExport,
    FaSearch,
    FaSlidersH,
    FaClock,
} from "react-icons/fa";

type RiwayatPeminjaman = {
    id: number;
    nama: string;
    username: string;
    kelas: string;
    judul: string;
    penulis: string;
    tanggal_pinjam: string;
    tanggal_jatuh_tempo: string;
    tanggal_kembali: string | null;
    status: string;
    jumlah: number;
};

type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: Array<{ url: string | null; label: string; active: boolean }>;
};

interface PageProps {
    riwayatPeminjaman: Paginated<RiwayatPeminjaman>;
    filterStatus: string;
    searchQuery: string;
}

export default function RiwayatPeminjamanPetugas({
    riwayatPeminjaman,
    filterStatus,
    searchQuery = "",
}: PageProps) {
    const [selectedRiwayat, setSelectedRiwayat] =
        useState<RiwayatPeminjaman | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = (data: RiwayatPeminjaman) => {
        setSelectedRiwayat(data);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedRiwayat(null);
    };

    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [selectedStatus, setSelectedStatus] = useState<string>(
        filterStatus || "semua",
    );
    const filterRef = useRef<HTMLDivElement>(null);

    // ✅ PERBAIKAN: Gunakan state lokal yang tidak terpengaruh oleh props
    const [searchTerm, setSearchTerm] = useState<string>(searchQuery);
    const [isSearching, setIsSearching] = useState(false); // ✅ Loading state
    const searchTimeout = useRef<NodeJS.Timeout | null>(null);

    // ✅ PERBAIKAN: Hanya sync saat pertama kali load atau saat searchQuery berubah dari backend
    useEffect(() => {
        setSearchTerm(searchQuery);
        setIsSearching(false); // ✅ Set false saat data dari backend sudah datang
    }, [searchQuery]);
    // Close dropdown jika klik di luar
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                filterRef.current &&
                !filterRef.current.contains(event.target as Node)
            ) {
                setIsFilterOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const formatDate = (date: string | null) => {
        if (!date || date === "-") return "-";
        const d = new Date(date);
        return d.toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    };

    const getStatusConfig = (status: string) => {
        switch (status) {
            case "menunggu_validasi":
                return {
                    badgeClass: "bg-yellow-100 text-yellow-800",
                    icon: <FaClock className="text-yellow-500" />,
                };
            case "dipinjam":
                return {
                    badgeClass: "bg-blue-100 text-blue-800",
                    icon: <FaClock className="text-blue-500" />,
                };
            case "terlambat":
                return {
                    badgeClass: "bg-red-100 text-red-800",
                    icon: <FaExclamationCircle className="text-red-500" />,
                };
            case "dikembalikan":
                return {
                    badgeClass: "bg-green-100 text-green-800",
                    icon: <FaCheckCircle className="text-green-500" />,
                };
            case "ditolak":
                return {
                    badgeClass: "bg-gray-100 text-gray-800",
                    icon: <FaExclamationCircle className="text-gray-500" />,
                };
            default:
                return {
                    badgeClass: "bg-gray-100 text-gray-800",
                    icon: <FaBook className="text-gray-500" />,
                };
        }
    };

    // ✅ Handler untuk filter status
    const handleFilterChange = (status: string) => {
        setSelectedStatus(status);
        setIsFilterOpen(false);

        const params: Record<string, string> = {};

        if (status !== "semua") {
            params.status = status;
        }

        if (searchTerm) {
            params.search = searchTerm;
        }

        router.get(route("petugas.riwayat-peminjaman.index"), params, {
            preserveState: true, // ✅ Preserve state agar input tidak reset
            preserveScroll: true,
        });
    };

    // ✅ PERBAIKAN: Handler untuk search dengan debounce yang lebih lama
    const handleSearch = (value: string) => {
        setSearchTerm(value); // ✅ Update lokal state immediately

        // Clear timeout sebelumnya
        if (searchTimeout.current) {
            clearTimeout(searchTimeout.current);
        }

        // ✅ Set timeout baru (800ms - balance antara responsif dan nyaman)
        searchTimeout.current = setTimeout(() => {
            setIsSearching(true); // ✅ Set true HANYA saat akan melakukan request

            const params: Record<string, string> = {};

            if (selectedStatus !== "semua") {
                params.status = selectedStatus;
            }

            if (value) {
                params.search = value;
            }

            router.get(route("petugas.riwayat-peminjaman.index"), params, {
                preserveState: true,
                preserveScroll: true,
                onFinish: () => {
                    setIsSearching(false); // ✅ Set false saat request selesai
                },
            });
        }, 800); // ✅ 800ms - sweet spot
    };

    // ✅ Clear search
    const handleClearSearch = () => {
        setSearchTerm("");
        setIsSearching(false);

        const params: Record<string, string> = {};

        if (selectedStatus !== "semua") {
            params.status = selectedStatus;
        }

        router.get(route("petugas.riwayat-peminjaman.index"), params, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleExport = () => {
        alert("Fitur export akan diintegrasikan nanti.");
    };

    if (!riwayatPeminjaman) {
        return (
            <AuthenticatedLayout
                header={
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Riwayat Peminjaman
                    </h2>
                }
            >
                <Head title="Riwayat Peminjaman" />
                <div className="py-12 text-center">
                    <div className="animate-pulse">Memuat data...</div>
                </div>
            </AuthenticatedLayout>
        );
    }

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
                <div className="mb-6 bg-gradient-to-r from-[#002A8C] to-[#4C0182] rounded-xl p-6 shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center space-x-3">
                        <FaHistory className="text-white text-2xl" />
                        <h1 className="text-2xl font-bold text-white">
                            Riwayat Peminjaman Buku
                        </h1>
                    </div>

                    <button
                        onClick={handleExport}
                        className="px-4 py-2 bg-white text-[#002A8C] rounded-lg transition flex items-center space-x-1"
                    >
                        <FaFileExport className="text-sm" />
                        <span>Export Data</span>
                    </button>
                </div>

                {/* SUMMARY CARDS */}
                <div className="hidden md:grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    {[
                        {
                            label: "Total Transaksi",
                            value: riwayatPeminjaman.total,
                            color: "bg-gradient-to-r from-[#4C0182] to-[#002A8C]",
                        },
                        {
                            label: "Sedang Dipinjam",
                            value: riwayatPeminjaman.data.filter(
                                (item) => item.status === "dipinjam",
                            ).length,
                            color: "bg-gradient-to-r from-[#4C0182] to-[#002A8C]",
                        },
                        {
                            label: "Terlambat",
                            value: riwayatPeminjaman.data.filter(
                                (item) => item.status === "terlambat",
                            ).length,
                            color: "bg-gradient-to-r from-[#4C0182] to-[#002A8C]",
                        },
                        {
                            label: "Sudah Dikembalikan",
                            value: riwayatPeminjaman.data.filter(
                                (item) => item.status === "dikembalikan",
                            ).length,
                            color: "bg-gradient-to-r from-[#4C0182] to-[#002A8C]",
                        },
                    ].map((card, index) => (
                        <div
                            key={index}
                            className={`${card.color} text-white text-center rounded-xl shadow-md p-4`}
                        >
                            <p className="text-md font-bold">{card.label}</p>
                            <h2 className="text-xl font-medium mt-1">
                                {card.value}
                            </h2>
                        </div>
                    ))}
                </div>

                {/* Search & Filter */}
                <div className="mb-6 flex flex-col sm:flex-row gap-4 max-w-7xl mx-auto">
                    <div className="relative flex-1">
                        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => handleSearch(e.target.value)}
                            placeholder="Cari siswa, judul buku, atau NISN..."
                            className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                        {/* ✅ Loading indicator */}
                        {isSearching && (
                            <div className="absolute right-10 top-1/2 transform -translate-y-1/2">
                                <div className="animate-spin h-4 w-4 border-2 border-purple-500 border-t-transparent rounded-full"></div>
                            </div>
                        )}
                        {searchTerm && !isSearching && (
                            <button
                                onClick={handleClearSearch}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                ✕
                            </button>
                        )}
                    </div>

                    {/* Filter Button */}
                    <div className="relative" ref={filterRef}>
                        <button
                            onClick={() => setIsFilterOpen(!isFilterOpen)}
                            className="px-4 py-2 bg-white border border-gray-300 rounded-lg flex items-center space-x-2 hover:bg-gray-50"
                        >
                            <FaSlidersH className="text-gray-600" />
                            <span className="font-medium text-gray-700">
                                Filter
                            </span>
                            {selectedStatus !== "semua" && (
                                <span className="ml-1 px-2 py-0.5 bg-purple-100 text-purple-800 text-xs rounded-full">
                                    1
                                </span>
                            )}
                        </button>

                        {/* Dropdown Filter */}
                        {isFilterOpen && (
                            <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                                <div className="py-1">
                                    <button
                                        onClick={() =>
                                            handleFilterChange("semua")
                                        }
                                        className={`block w-full text-left px-4 py-2 text-sm ${
                                            selectedStatus === "semua"
                                                ? "bg-purple-100 text-purple-800 font-medium"
                                                : "text-gray-700 hover:bg-gray-100"
                                        }`}
                                    >
                                        Semua Status
                                    </button>
                                    <button
                                        onClick={() =>
                                            handleFilterChange(
                                                "menunggu_validasi",
                                            )
                                        }
                                        className={`block w-full text-left px-4 py-2 text-sm ${
                                            selectedStatus ===
                                            "menunggu_validasi"
                                                ? "bg-yellow-100 text-yellow-800 font-medium"
                                                : "text-gray-700 hover:bg-gray-100"
                                        }`}
                                    >
                                        Menunggu Validasi
                                    </button>
                                    <button
                                        onClick={() =>
                                            handleFilterChange("dipinjam")
                                        }
                                        className={`block w-full text-left px-4 py-2 text-sm ${
                                            selectedStatus === "dipinjam"
                                                ? "bg-blue-100 text-blue-800 font-medium"
                                                : "text-gray-700 hover:bg-gray-100"
                                        }`}
                                    >
                                        Sedang Dipinjam
                                    </button>
                                    <button
                                        onClick={() =>
                                            handleFilterChange("terlambat")
                                        }
                                        className={`block w-full text-left px-4 py-2 text-sm ${
                                            selectedStatus === "terlambat"
                                                ? "bg-red-100 text-red-800 font-medium"
                                                : "text-gray-700 hover:bg-gray-100"
                                        }`}
                                    >
                                        Terlambat
                                    </button>
                                    <button
                                        onClick={() =>
                                            handleFilterChange("dikembalikan")
                                        }
                                        className={`block w-full text-left px-4 py-2 text-sm ${
                                            selectedStatus === "dikembalikan"
                                                ? "bg-green-100 text-green-800 font-medium"
                                                : "text-gray-700 hover:bg-gray-100"
                                        }`}
                                    >
                                        Dikembalikan
                                    </button>
                                    <button
                                        onClick={() =>
                                            handleFilterChange("ditolak")
                                        }
                                        className={`block w-full text-left px-4 py-2 text-sm ${
                                            selectedStatus === "ditolak"
                                                ? "bg-gray-100 text-gray-800 font-medium"
                                                : "text-gray-700 hover:bg-gray-100"
                                        }`}
                                    >
                                        Ditolak
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Info hasil pencarian */}
                {searchQuery && ( // ✅ Gunakan searchQuery (dari backend) bukan searchTerm
                    <div className="mb-4 max-w-7xl mx-auto">
                        <p className="text-sm text-gray-600">
                            Menampilkan hasil pencarian untuk:{" "}
                            <span className="font-semibold text-gray-900">
                                "{searchQuery}"
                            </span>{" "}
                            ({riwayatPeminjaman.total} hasil)
                        </p>
                    </div>
                )}

                {/* Riwayat List */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden max-w-7xl mx-auto">
                    <div className="overflow-x-auto">
                        {/* RESULT INFO */}
                        <div className="flex justify-between items-center mb-4 text-sm text-gray-600"></div>

                        {/* TABLE SECTION */}
                        <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden max-w-7xl mx-auto">
                            <div className="overflow-x-auto">
                                <table className="min-w-full text-sm">
                                    {/* TABLE HEAD */}
                                    <thead className="bg-gradient-to-r from-[#4C0182] to-[#002A8C] text-white">
                                        <tr className="text-left text-xs font-semibold uppercase tracking-wider">
                                            <th className="px-6 py-3">No</th>
                                            <th className="px-6 py-3">Siswa</th>
                                            <th className="px-6 py-3">Buku</th>
                                            <th className="px-6 py-3">
                                                Tanggal
                                            </th>
                                            <th className="px-6 py-3">
                                                Status
                                            </th>
                                            <th className="px-6 py-3 text-center">
                                                Aksi
                                            </th>
                                        </tr>
                                    </thead>

                                    {/* TABLE BODY */}
                                    <tbody className="divide-y divide-gray-100 bg-white">
                                        {riwayatPeminjaman.data.length > 0 ? (
                                            riwayatPeminjaman.data.map(
                                                (riwayat, index) => {
                                                    const config =
                                                        getStatusConfig(
                                                            riwayat.status,
                                                        );

                                                    const isLate =
                                                        riwayat.status ===
                                                        "terlambat";

                                                    return (
                                                        <tr
                                                            key={riwayat.id}
                                                            className={`transition duration-150 ${
                                                                isLate
                                                                    ? "bg-red-50 hover:bg-red-100"
                                                                    : "hover:bg-gray-50"
                                                            }`}
                                                        >
                                                            {/* NO */}
                                                            <td className="px-6 py-3 whitespace-nowrap font-medium text-gray-700">
                                                                {(riwayatPeminjaman.current_page -
                                                                    1) *
                                                                    riwayatPeminjaman.per_page +
                                                                    index +
                                                                    1}
                                                            </td>

                                                            {/* SISWA */}
                                                            <td className="px-6 py-3">
                                                                <p className="font-semibold text-gray-900">
                                                                    {
                                                                        riwayat.nama
                                                                    }
                                                                </p>
                                                                <p className="text-xs text-gray-500">
                                                                    {
                                                                        riwayat.kelas
                                                                    }
                                                                </p>
                                                            </td>

                                                            {/* BUKU */}
                                                            <td className="px-6 py-3">
                                                                <p className="font-medium text-gray-900">
                                                                    {
                                                                        riwayat.judul
                                                                    }
                                                                </p>
                                                                <p className="text-xs text-gray-500">
                                                                    oleh{" "}
                                                                    {
                                                                        riwayat.penulis
                                                                    }
                                                                </p>
                                                            </td>

                                                            {/* TANGGAL */}
                                                            <td className="px-6 py-3 whitespace-nowrap text-gray-700">
                                                                <p>
                                                                    {formatDate(
                                                                        riwayat.tanggal_pinjam,
                                                                    )}
                                                                </p>
                                                                <p className="text-xs text-gray-400">
                                                                    Jatuh Tempo:{" "}
                                                                    {formatDate(
                                                                        riwayat.tanggal_jatuh_tempo,
                                                                    )}
                                                                </p>
                                                            </td>

                                                            {/* STATUS */}
                                                            <td className="px-6 py-3 whitespace-nowrap">
                                                                <span
                                                                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${config.badgeClass}`}
                                                                >
                                                                    {riwayat.status ===
                                                                    "menunggu_validasi"
                                                                        ? "Menunggu Validasi"
                                                                        : riwayat.status ===
                                                                            "dipinjam"
                                                                          ? "Sedang Dipinjam"
                                                                          : riwayat.status ===
                                                                              "terlambat"
                                                                            ? "Terlambat"
                                                                            : riwayat.status ===
                                                                                "dikembalikan"
                                                                              ? "Dikembalikan"
                                                                              : riwayat.status ===
                                                                                  "ditolak"
                                                                                ? "Ditolak"
                                                                                : riwayat.status}
                                                                </span>
                                                            </td>

                                                            {/* AKSI */}
                                                            <td className="px-6 py-3 whitespace-nowrap text-center">
                                                                <button
                                                                    onClick={() =>
                                                                        openModal(
                                                                            riwayat,
                                                                        )
                                                                    }
                                                                    className="px-4 py-1.5 text-xs font-medium rounded-lg bg-[#002A8C] text-white hover:bg-[#4C0182] transition"
                                                                >
                                                                    Detail
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    );
                                                },
                                            )
                                        ) : (
                                            <tr>
                                                <td
                                                    colSpan={6}
                                                    className="px-6 py-14 text-center text-gray-500"
                                                >
                                                    <div className="flex flex-col items-center">
                                                        <FaSearch className="text-4xl text-gray-300 mb-3" />
                                                        <p className="text-lg font-medium">
                                                            Tidak ada data
                                                            ditemukan
                                                        </p>
                                                        <p className="text-sm mt-1">
                                                            Coba ubah kata kunci
                                                            atau filter
                                                        </p>
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Pagination */}
                {riwayatPeminjaman.last_page > 1 && (
                    <div className="mt-6 flex justify-center">
                        <nav className="inline-flex rounded-md shadow">
                            {riwayatPeminjaman.links.map((link, index) => (
                                <button
                                    key={index}
                                    onClick={() =>
                                        link.url && router.get(link.url)
                                    }
                                    disabled={!link.url}
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                    className={`px-4 py-2 border text-sm font-medium ${
                                        link.active
                                            ? "bg-purple-600 text-white border-purple-600"
                                            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50 disabled:opacity-50"
                                    }`}
                                />
                            ))}
                        </nav>
                    </div>
                )}

                {/* DETAIL MODAL */}
                {isModalOpen && selectedRiwayat && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                        {/* Overlay */}
                        <div
                            className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
                            onClick={closeModal}
                        ></div>

                        {/* Modal Container */}
                        <div className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl z-10 animate-fadeIn overflow-hidden">
                            {/* Header */}
                            <div className="bg-gradient-to-r from-[#002A8C] to-[#4C0182] p-5 text-white flex justify-between items-center">
                                <div>
                                    <h3 className="text-lg font-bold">
                                        Detail Riwayat Peminjaman
                                    </h3>
                                    <p className="text-sm opacity-80">
                                        ID Transaksi: #{selectedRiwayat.id}
                                    </p>
                                </div>
                                <button
                                    onClick={closeModal}
                                    className="text-white text-xl font-bold hover:opacity-80"
                                >
                                    ×
                                </button>
                            </div>

                            {/* Body */}
                            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                                {/* Data Siswa */}
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <h4 className="font-semibold text-gray-800 mb-2">
                                        Informasi Siswa
                                    </h4>
                                    <p>
                                        <span className="font-medium">
                                            Nama:
                                        </span>{" "}
                                        {selectedRiwayat.nama}
                                    </p>
                                    <p>
                                        <span className="font-medium">
                                            NISN:
                                        </span>{" "}
                                        {selectedRiwayat.username}
                                    </p>
                                    <p>
                                        <span className="font-medium">
                                            Kelas:
                                        </span>{" "}
                                        {selectedRiwayat.kelas}
                                    </p>
                                </div>

                                {/* Data Buku */}
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <h4 className="font-semibold text-gray-800 mb-2">
                                        Informasi Buku
                                    </h4>
                                    <p>
                                        <span className="font-medium">
                                            Judul:
                                        </span>{" "}
                                        {selectedRiwayat.judul}
                                    </p>
                                    <p>
                                        <span className="font-medium">
                                            Penulis:
                                        </span>{" "}
                                        {selectedRiwayat.penulis}
                                    </p>
                                    <p>
                                        <span className="font-medium">
                                            Jumlah:
                                        </span>{" "}
                                        {selectedRiwayat.jumlah} buku
                                    </p>
                                </div>

                                {/* Data Tanggal */}
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <h4 className="font-semibold text-gray-800 mb-2">
                                        Informasi Tanggal
                                    </h4>
                                    <p>
                                        <span className="font-medium">
                                            Tanggal Pinjam:
                                        </span>{" "}
                                        {formatDate(
                                            selectedRiwayat.tanggal_pinjam,
                                        )}
                                    </p>
                                    <p>
                                        <span className="font-medium">
                                            Jatuh Tempo:
                                        </span>{" "}
                                        {formatDate(
                                            selectedRiwayat.tanggal_jatuh_tempo,
                                        )}
                                    </p>
                                    <p>
                                        <span className="font-medium">
                                            Tanggal Kembali:
                                        </span>{" "}
                                        {selectedRiwayat.tanggal_kembali
                                            ? formatDate(
                                                  selectedRiwayat.tanggal_kembali,
                                              )
                                            : "-"}
                                    </p>
                                </div>

                                {/* Status */}
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <h4 className="font-semibold text-gray-800 mb-2">
                                        Status
                                    </h4>
                                    <span
                                        className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusConfig(selectedRiwayat.status).badgeClass}`}
                                    >
                                        {formatStatus(selectedRiwayat.status)}
                                    </span>
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="p-4 border-t flex justify-end">
                                <button
                                    onClick={closeModal}
                                    className="px-5 py-2 bg-gradient-to-r from-[#002A8C] to-[#4C0182] text-white rounded-lg hover:opacity-90 transition"
                                >
                                    Tutup
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Footer Note */}
                <div className="mt-8 text-center text-sm text-gray-500">
                    Riwayat mencakup semua aktivitas peminjaman dari seluruh
                    siswa.
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
