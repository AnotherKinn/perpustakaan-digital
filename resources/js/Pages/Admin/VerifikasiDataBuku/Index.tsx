import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import { FaBook, FaUser, FaCalendarAlt, FaInfoCircle } from "react-icons/fa";

type Buku = {
    id: number;
    judul: string;
    cover: string | null;
    penulis: string;
    tahun_terbit: number;
    kategori: string;
    stok: number;
    created_at: string;
    created_by: string;
};

type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    total: number;
    links: Array<{ url: string | null; label: string; active: boolean }>;
};

type PageProps = {
    dataBuku: Paginated<Buku>;
};

export default function IndexVerifikasiBuku({ dataBuku }: PageProps) {
    const formatDate = (date: string | null) => {
        if (!date) return "-";
        const d = new Date(date);
        return d.toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Verifikasi Buku
                </h2>
            }
        >
            <Head title="Verifikasi Buku" />

            <div className="py-6 px-6">
                {/* HERO SIGNATURE */}
                <div className="bg-gradient-to-r from-[#002A8C] to-[#4C0182] rounded-2xl p-6 shadow-md text-white mb-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold">
                                Validasi Pengajuan Buku
                            </h1>
                            <p className="text-white/80 text-sm mt-1">
                                Pastikan data buku sesuai sebelum disetujui.
                            </p>
                        </div>

                        <div className="text-right">
                            <p className="text-sm text-white/80">
                                Total Menunggu
                            </p>
                            <p className="text-3xl font-bold">
                                {dataBuku.total}
                            </p>
                        </div>
                    </div>
                </div>

                {/* EMPTY STATE */}
                {dataBuku.data.length === 0 && (
                    <div className="bg-white rounded-2xl shadow-md p-12 text-center border border-gray-100">
                        <FaBook className="mx-auto text-gray-300 text-4xl mb-4" />
                        <p className="text-gray-600">
                            Tidak ada buku yang perlu diverifikasi.
                        </p>
                    </div>
                )}

                {/* GRID */}
                {dataBuku.data.length > 0 && (
                    <div className="space-y-4">
                        {dataBuku.data.map((buku) => (
                            <div
                                key={buku.id}
                                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition border border-gray-100 border-l-4 border-[#002A8C] p-4"
                            >
                                <div className="flex gap-4">
                                    {/* Cover kecil */}
                                    <div className="w-24 h-32 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                                        {buku.cover ? (
                                            <img
                                                src={`/storage/${buku.cover}`}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex items-center justify-center h-full">
                                                <FaBook className="text-gray-300 text-2xl" />
                                            </div>
                                        )}
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 flex flex-col justify-between">
                                        <div>
                                            <h3 className="font-semibold text-gray-800 text-base">
                                                {buku.judul}
                                            </h3>

                                            <p className="text-sm text-gray-500">
                                                oleh {buku.penulis}
                                            </p>

                                            <div className="mt-2 flex flex-wrap gap-4 text-sm text-gray-600">
                                                <div className="flex items-center">
                                                    <FaCalendarAlt className="mr-2 text-[#002A8C]" />
                                                    {formatDate(
                                                        buku.created_at,
                                                    )}
                                                </div>

                                                <div className="flex items-center">
                                                    <FaUser className="mr-2 text-[#4C0182]" />
                                                    {buku.created_by}
                                                </div>

                                                <div className="bg-[#002A8C]/10 text-[#002A8C] text-xs px-3 py-1 rounded-full font-medium">
                                                    {buku.stok} Eksemplar
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-3">
                                            <button
                                                onClick={() =>
                                                    router.get(
                                                        route(
                                                            "admin.verifikasi-buku.show",
                                                            buku.id,
                                                        ),
                                                    )
                                                }
                                                className="bg-[#002A8C] hover:bg-[#001F66] text-white px-4 py-2 rounded-xl text-sm font-medium transition"
                                            >
                                                <FaInfoCircle className="inline mr-1" />
                                                Lihat Detail
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {dataBuku.last_page > 1 && (
                    <div className="mt-10 flex justify-center">
                        <div className="flex space-x-2">
                            {dataBuku.links.map((link, i) => (
                                <button
                                    key={i}
                                    onClick={() =>
                                        link.url && router.get(link.url)
                                    }
                                    disabled={!link.url}
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                    className={`px-4 py-2 rounded-lg text-sm border ${
                                        link.active
                                            ? "bg-[#002A8C] text-white border-[#002A8C]"
                                            : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                                    }`}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
