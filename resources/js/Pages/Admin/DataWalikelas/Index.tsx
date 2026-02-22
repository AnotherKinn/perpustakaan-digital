import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router, usePage } from "@inertiajs/react";
import { useEffect } from "react";
import {
    FaUsers,
    FaPlus,
    FaEdit,
    FaTrash,
    FaSearch,
    FaChalkboardTeacher,
} from "react-icons/fa";

type Kelas = {
    id: number;
    nama_kelas: string;
};

type Walikelas = {
    id: number;
    nama_walikelas: string;
    kelas: Kelas | null;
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
    walikelas: Paginated<Walikelas>;
};

export default function IndexDataWalikelas({ walikelas }: PageProps) {
    const { flash } = usePage().props as any;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [walikelas.current_page]);

    const handleDelete = (id: number) => {
        if (
            confirm(
                "Yakin ingin menghapus data walikelas ini? Tindakan ini tidak dapat dibatalkan.",
            )
        ) {
            router.delete(route("admin.data-walikelas.destroy", id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Manajemen Data Walikelas
                </h2>
            }
        >
            <Head title="Manajemen Data Walikelas" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">

                {/* 🔷 HERO HEADER */}
                <div
                    className="mb-6 rounded-2xl p-6 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                    style={{
                        background:
                            "linear-gradient(90deg, #002A8C, #4C0182)",
                    }}
                >
                    <div className="flex items-center gap-4 text-white">
                        <FaChalkboardTeacher className="text-3xl hidden md:block" />
                        <div>
                            <h1 className="text-2xl font-bold">
                                Manajemen Walikelas
                            </h1>
                            <p className="text-sm opacity-80">
                                Kelola penugasan wali kelas untuk setiap kelas
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() =>
                            router.get(route("admin.data-walikelas.create"))
                        }
                        className="bg-white text-[#002A8C] px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition flex items-center gap-2"
                    >
                        <FaPlus />
                        Tambah Walikelas
                    </button>
                </div>

                {/* ✅ FLASH MESSAGE */}
                {flash?.success && (
                    <div className="mb-6 bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded">
                        {flash.success}
                    </div>
                )}

                {/* 📊 STATISTICS */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition border-l-4 border-[#002A8C]">
                        <p className="text-sm font-bold text-[#4C0182] uppercase tracking-wide">
                            Total Walikelas
                        </p>
                        <p className="text-3xl font-bold text-[#4C0182] mt-1">
                            {walikelas.total}
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition border-l-4 border-[#002A8C]">
                        <p className="text-sm font-bold text-[#4C0182] uppercase tracking-wide">
                            Kelas Terhubung
                        </p>
                        <p className="text-3xl font-bold text-[#4C0182] mt-1">
                            {
                                walikelas.data.filter(
                                    (w) => w.kelas !== null,
                                ).length
                            }
                        </p>
                    </div>
                </div>

                {/* 🔍 SEARCH */}
                <div className="bg-white p-4 rounded-2xl shadow-md mb-6 flex items-center gap-4">
                    <div className="relative flex-1">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari nama walikelas atau kelas..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#002A8C] focus:border-transparent"
                        />
                    </div>
                </div>

                {/* 📋 TABLE */}
                <div className="bg-white rounded-2xl shadow-md overflow-hidden">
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
                                    <th className="px-6 py-3">Nama Walikelas</th>
                                    <th className="px-6 py-3">Kelas</th>
                                    <th className="px-6 py-3 text-center">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200">
                                {walikelas.data.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="px-6 py-16 text-center text-gray-500"
                                        >
                                            <FaUsers className="mx-auto text-5xl mb-4 text-gray-300" />
                                            Belum ada data walikelas.
                                        </td>
                                    </tr>
                                ) : (
                                    walikelas.data.map((wali, index) => (
                                        <tr
                                            key={wali.id}
                                            className="hover:bg-gray-50 transition"
                                        >
                                            <td className="px-6 py-4 text-sm">
                                                {(walikelas.current_page - 1) *
                                                    walikelas.per_page +
                                                    index +
                                                    1}
                                            </td>

                                            <td className="px-6 py-4 font-medium text-gray-800">
                                                {wali.nama_walikelas}
                                            </td>

                                            <td className="px-6 py-4">
                                                {wali.kelas ? (
                                                    <span className="px-2 py-1 text-xs rounded-full bg-[#002A8C]/10 text-[#002A8C] font-medium">
                                                        {wali.kelas.nama_kelas}
                                                    </span>
                                                ) : (
                                                    <span className="text-gray-400">
                                                        -
                                                    </span>
                                                )}
                                            </td>

                                            <td className="px-6 py-4 text-center">
                                                <div className="flex justify-center gap-3">
                                                    <button
                                                        onClick={() =>
                                                            router.get(
                                                                route(
                                                                    "admin.data-walikelas.edit",
                                                                    wali.id,
                                                                ),
                                                            )
                                                        }
                                                        className="p-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 transition"
                                                    >
                                                        <FaEdit />
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            handleDelete(
                                                                wali.id,
                                                            )
                                                        }
                                                        className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition"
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

                {/* 🔢 PAGINATION */}
                {walikelas.last_page > 1 && (
                    <div className="mt-6 flex justify-center">
                        <nav className="inline-flex rounded-md shadow">
                            {walikelas.links.map((link, index) => (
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
                    E-Pustaka • Role Admin
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
