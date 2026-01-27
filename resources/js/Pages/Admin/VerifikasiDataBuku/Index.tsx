// resources/js/Pages/Admin/VerifikasiDataBuku/Index.tsx
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import {
    FaBook,
    FaCheckCircle,
    FaTimesCircle,
    FaUser,
    FaTag,
    FaCalendarAlt,
    FaInfoCircle,
} from "react-icons/fa";

type Creator = {
    id: number;
    nama: string;
};

type Buku = {
    id: number;
    judul: string;
    cover: string | null;
    penulis: string;
    penerbit: string;
    tahun_terbit: number;
    isbn: string;
    kategori: string;
    deskripsi: string | null;
    stok: number;
    created_at: string;
    created_by: string;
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
    dataBuku: Paginated<Buku>;
};

export default function IndexVerifikasiBuku({ dataBuku }: PageProps) {
    const handleVerify = (id: number) => {
        if (confirm("Yakin ingin memverifikasi buku ini?")) {
            router.post(route("admin.verifikasi-buku.verify", id));
        }
    };

    const handleReject = (id: number) => {
        if (confirm("Yakin ingin menolak buku ini?")) {
            router.post(route("admin.verifikasi-buku.reject", id));
        }
    };

    const formatDate = (date: string | null) => {
        if(!date || date === "-") return "-";

        const d = new Date(date);
        return d.toLocaleDateString('id-ID', {
            'day': '2-digit',
            'month': 'long',
            'year': 'numeric'
        })
    }

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Verifikasi Data Buku
                </h2>
            }
        >
            <Head title="Verifikasi Data Buku" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 shadow-md flex items-center space-x-3">
                    <FaBook className="text-blue-600 text-2xl" />
                    <h1 className="text-2xl font-bold text-gray-800">
                        Verifikasi Data Buku
                    </h1>
                </div>

                {/* Info Note */}
                <div className="mb-6 bg-yellow-50 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded">
                    <p className="text-sm">
                        <strong>Catatan:</strong> Hanya buku dengan status
                        "Diajukan" yang ditampilkan. Verifikasi jika data sudah
                        sesuai.
                    </p>
                </div>

                {/* Cards Grid */}
                {dataBuku.data.length === 0 ? (
                    <div className="text-center py-12 bg-gray-50 rounded-xl">
                        <FaInfoCircle className="mx-auto text-gray-400 text-4xl mb-3" />
                        <p className="text-gray-600">
                            Tidak ada data buku yang menunggu verifikasi.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {dataBuku.data.map((buku) => (
                            <div
                                key={buku.id}
                                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
                            >
                                {/* Cover Image */}
                                <div className="h-48 bg-gray-100 relative">
                                    {buku.cover ? (
                                        <img
                                            src={`/storage/${buku.cover}`}
                                            alt={buku.judul}
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                                (
                                                    e.target as HTMLImageElement
                                                ).src =
                                                    "https://via.placeholder.com/300x450/CCCCCC/FFFFFF?text=No+Cover";
                                            }}
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-gray-200">
                                            <FaBook className="text-gray-400 text-5xl" />
                                        </div>
                                    )}
                                    <div className="absolute top-3 right-3 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                                        {buku.stok} eksemplar
                                    </div>
                                </div>

                                {/* Card Content */}
                                <div className="p-5">
                                    <h3 className="font-bold text-lg text-gray-800 line-clamp-2">
                                        {buku.judul}
                                    </h3>
                                    <p className="text-sm text-gray-600 mt-1">
                                        oleh {buku.penulis}
                                    </p>

                                    <div className="mt-4 space-y-2 text-sm">
                                        <div className="flex items-center">
                                            <FaTag className="text-gray-500 mr-2" />
                                            <span className="text-gray-700">
                                                {buku.kategori}
                                            </span>
                                        </div>
                                        <div className="flex items-center">
                                            <FaCalendarAlt className="text-gray-500 mr-2" />
                                            <span className="text-gray-700">
                                                {buku.tahun_terbit}
                                            </span>
                                        </div>
                                        <div className="flex items-center">
                                            <FaUser className="text-gray-500 mr-2" />
                                            <span className="text-gray-700">
                                                Diajukan oleh: {buku.created_by}
                                            </span>
                                        </div>
                                    </div>

                                    {buku.created_at && (
                                        <p className="mt-3 text-xs text-gray-600 line-clamp-2">
                                            Tanggal Pengajuan: {formatDate(buku.created_at)}
                                        </p>
                                    )}

                                    <div className="mt-5">
                                        <button
                                            onClick={() =>
                                                router.get(
                                                    route(
                                                        "admin.verifikasi-buku.show",
                                                        buku.id,
                                                    ),
                                                )
                                            }
                                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg flex items-center justify-center text-sm transition"
                                        >
                                            <FaInfoCircle className="mr-1" />{" "}
                                            Lihat Detail
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {dataBuku.last_page > 1 && (
                    <div className="mt-8 flex justify-center">
                        <nav className="inline-flex rounded-md shadow">
                            {dataBuku.links.map((link, index) => (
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
                                            ? "bg-blue-600 text-white border-blue-600"
                                            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50 disabled:opacity-50"
                                    }`}
                                />
                            ))}
                        </nav>
                    </div>
                )}

                {/* Footer Note */}
                <div className="mt-8 text-center text-sm text-gray-500">
                    Verifikasi hanya jika data buku sudah sesuai dengan dokumen
                    fisik.
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
