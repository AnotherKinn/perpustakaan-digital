import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router, usePage } from "@inertiajs/react";
import { useEffect } from "react";
import {
    FaGraduationCap,
    FaPlus,
    FaEdit,
    FaTrash,
    FaSearch,
    FaUserGraduate,
} from "react-icons/fa";

type Jurusan = {
    id: number;
    nama_jurusan: string;
    jumlah_siswa: number;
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
    jurusan: Paginated<Jurusan>;
    stats?: {
        total: number;
        total_siswa: number;
    };
};

export default function IndexDataJurusan({ jurusan, stats }: PageProps) {
    const { flash } = usePage().props as any;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [jurusan.current_page]);

    const handleDelete = (id: number) => {
        if (
            confirm(
                "Yakin ingin menghapus jurusan ini? Pastikan tidak ada siswa yang terkait.",
            )
        ) {
            router.delete(route("admin.data-jurusan.destroy", id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Manajemen Data Jurusan
                </h2>
            }
        >
            <Head title="Manajemen Data Jurusan" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">
                {/* HEADER GRADIENT */}
                <div
                    className="mb-6 rounded-2xl p-6 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                    style={{
                        background: "linear-gradient(90deg, #002A8C, #4C0182)",
                    }}
                >
                    <div className="flex items-center gap-4 text-white">
                        <FaGraduationCap className="text-3xl hidden md:block" />
                        <div>
                            <h1 className="text-2xl font-bold">
                                Manajemen Jurusan
                            </h1>
                            <p className="text-sm opacity-80">
                                Kelola struktur jurusan dalam sistem
                                perpustakaan
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() =>
                            router.get(route("admin.data-jurusan.create"))
                        }
                        className="bg-white text-[#002A8C] px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition flex items-center gap-2"
                    >
                        <FaPlus />
                        Tambah Jurusan
                    </button>
                </div>

                {/* FLASH */}
                {flash?.success && (
                    <div className="mb-6 bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded">
                        {flash.success}
                    </div>
                )}

                {/* STATISTICS */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-[#002A8C]">
                        <p className="text-sm font-bold text-[#4C0182] uppercase">
                            Total Jurusan
                        </p>
                        <p className="text-3xl font-bold text-[#4C0182] mt-1">
                            {stats?.total ?? jurusan.total}
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-[#002A8C]">
                        <p className="text-sm font-bold text-[#4C0182] uppercase">
                            Total Siswa Terdaftar
                        </p>
                        <p className="text-3xl font-bold text-[#4C0182] mt-1">
                            {stats?.total_siswa ?? "-"}
                        </p>
                    </div>
                </div>

                {/* SEARCH */}
                <div className="bg-white p-4 rounded-xl shadow mb-6">
                    <div className="relative">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari nama jurusan..."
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
                                    <th className="px-6 py-3">Nama Jurusan</th>
                                    <th className="px-6 py-3">Jumlah Siswa</th>
                                    <th className="px-6 py-3 text-center w-32">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200">
                                {jurusan.data.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="px-6 py-16 text-center text-gray-500"
                                        >
                                            <FaGraduationCap className="mx-auto text-5xl mb-4 text-gray-300" />
                                            <p>Belum ada data jurusan.</p>
                                            <button
                                                onClick={() =>
                                                    router.get(
                                                        route(
                                                            "admin.data-jurusan.create",
                                                        ),
                                                    )
                                                }
                                                className="mt-4 bg-[#002A8C] text-white px-4 py-2 rounded-lg hover:bg-[#001f6b]"
                                            >
                                                Tambah Jurusan Pertama
                                            </button>
                                        </td>
                                    </tr>
                                ) : (
                                    jurusan.data.map((j, index) => (
                                        <tr
                                            key={j.id}
                                            className="hover:bg-gray-50 transition"
                                        >
                                            <td className="px-6 py-4 text-sm text-gray-700">
                                                {(jurusan.current_page - 1) *
                                                    jurusan.per_page +
                                                    index +
                                                    1}
                                            </td>

                                            <td className="px-6 py-4 font-medium text-gray-800">
                                                {j.nama_jurusan}
                                            </td>

                                            <td className="px-6 py-4">
                                                <span
                                                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                                                        j.jumlah_siswa > 0
                                                            ? "bg-[#002A8C]/10 text-[#002A8C]"
                                                            : "bg-gray-100 text-gray-500"
                                                    }`}
                                                >
                                                    <FaUserGraduate className="mr-1" />
                                                    {j.jumlah_siswa} Siswa
                                                </span>
                                            </td>

                                            <td className="px-6 py-4 text-center">
                                                <div className="flex justify-center gap-3">
                                                    <button
                                                        onClick={() =>
                                                            router.get(
                                                                route(
                                                                    "admin.data-jurusan.edit",
                                                                    j.id,
                                                                ),
                                                            )
                                                        }
                                                        className="p-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600"
                                                    >
                                                        <FaEdit />
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            handleDelete(j.id)
                                                        }
                                                        disabled={
                                                            j.jumlah_siswa > 0
                                                        }
                                                        className={`p-2 rounded-lg transition ${
                                                            j.jumlah_siswa > 0
                                                                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                                                : "bg-red-50 hover:bg-red-100 text-red-600"
                                                        }`}
                                                        title={
                                                            j.jumlah_siswa > 0
                                                                ? "Tidak bisa dihapus karena masih digunakan oleh siswa"
                                                                : "Hapus Jurusan"
                                                        }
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

                {/* PAGINATION */}
                {jurusan.last_page > 1 && (
                    <div className="mt-6 flex justify-center">
                        <nav className="inline-flex rounded-md shadow">
                            {jurusan.links.map((link, index) => (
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
