import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router, usePage } from "@inertiajs/react";
import { useEffect } from "react";
import {
    FaChalkboard,
    FaPlus,
    FaEdit,
    FaTrash,
    FaSearch,
    FaUserGraduate,
    FaUser,
} from "react-icons/fa";

type Walikelas = {
    id: number;
    nama_walikelas: string;
};

type Kelas = {
    id: number;
    nama_kelas: string;
    walikelas: Walikelas | null;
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
    kelas: Paginated<Kelas>;
};

export default function IndexDataKelas({ kelas }: PageProps) {
    const { flash } = usePage().props as any;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [kelas.current_page]);

    const handleDelete = (id: number) => {
        if (
            confirm(
                "Yakin ingin menghapus kelas ini? Pastikan tidak ada siswa atau walikelas yang terkait."
            )
        ) {
            router.delete(route("admin.data-kelas.destroy", id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Manajemen Data Kelas
                </h2>
            }
        >
            <Head title="Manajemen Data Kelas" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">

                {/* HEADER GRADIENT */}
                <div
                    className="mb-6 rounded-2xl p-6 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                    style={{
                        background: "linear-gradient(90deg, #002A8C, #4C0182)",
                    }}
                >
                    <div className="flex items-center gap-4 text-white">
                        <FaChalkboard className="text-3xl hidden md:block" />
                        <div>
                            <h1 className="text-2xl font-bold">
                                Manajemen Struktur Kelas
                            </h1>
                            <p className="text-sm opacity-80">
                                Kelola kelas, wali kelas, dan jumlah siswa secara terpusat.
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() =>
                            router.get(route("admin.data-kelas.create"))
                        }
                        className="bg-white text-[#002A8C] px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition flex items-center gap-2"
                    >
                        <FaPlus />
                        Tambah Kelas
                    </button>
                </div>

                {/* FLASH MESSAGE */}
                {flash?.success && (
                    <div className="mb-6 bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded">
                        {flash.success}
                    </div>
                )}

                {/* STATISTICS */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <StatCard
                        title="Total Kelas"
                        value={kelas.total}
                    />
                    <StatCard
                        title="Kelas Tanpa Wali"
                        value={
                            kelas.data.filter(
                                (k) => !k.walikelas
                            ).length
                        }
                    />
                </div>

                {/* SEARCH */}
                <div className="bg-white p-4 rounded-xl shadow mb-6 flex items-center gap-4">
                    <div className="relative flex-1">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari nama kelas..."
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
                                    <th className="px-6 py-3">Nama Kelas</th>
                                    <th className="px-6 py-3">Wali Kelas</th>
                                    <th className="px-6 py-3">Jumlah Siswa</th>
                                    <th className="px-6 py-3 text-center">Aksi</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200">
                                {kelas.data.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="px-6 py-16 text-center text-gray-500"
                                        >
                                            <FaChalkboard className="mx-auto text-5xl mb-4 text-gray-300" />
                                            <p className="mb-4">
                                                Belum ada data kelas.
                                            </p>
                                            <button
                                                onClick={() =>
                                                    router.get(
                                                        route(
                                                            "admin.data-kelas.create"
                                                        )
                                                    )
                                                }
                                                className="bg-[#002A8C] text-white px-4 py-2 rounded-lg hover:bg-[#001f6b] transition"
                                            >
                                                Tambah Kelas Pertama
                                            </button>
                                        </td>
                                    </tr>
                                ) : (
                                    kelas.data.map((k, index) => (
                                        <tr
                                            key={k.id}
                                            className="hover:bg-gray-50"
                                        >
                                            <td className="px-6 py-4 text-sm text-gray-700">
                                                {(kelas.current_page - 1) *
                                                    kelas.per_page +
                                                    index +
                                                    1}
                                            </td>

                                            <td className="px-6 py-4 font-medium text-gray-800">
                                                {k.nama_kelas}
                                            </td>

                                            <td className="px-6 py-4">
                                                {k.walikelas ? (
                                                    <div className="flex items-center gap-2 text-gray-700">
                                                        <FaUser className="text-gray-400" />
                                                        {k.walikelas.nama_walikelas}
                                                    </div>
                                                ) : (
                                                    <span className="text-red-600 font-semibold">
                                                        Belum Ditentukan
                                                    </span>
                                                )}
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#002A8C]/10 text-[#002A8C]">
                                                    <FaUserGraduate className="mr-1" />
                                                    {k.jumlah_siswa} Siswa
                                                </span>
                                            </td>

                                            <td className="px-6 py-4 text-center">
                                                <div className="flex justify-center gap-3">
                                                    <button
                                                        onClick={() =>
                                                            router.get(
                                                                route(
                                                                    "admin.data-kelas.edit",
                                                                    k.id
                                                                )
                                                            )
                                                        }
                                                        className="p-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600"
                                                    >
                                                        <FaEdit />
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            handleDelete(k.id)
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
