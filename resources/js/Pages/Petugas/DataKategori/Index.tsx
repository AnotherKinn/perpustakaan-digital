import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, usePage } from '@inertiajs/react';
import { FaTag, FaPlus, FaEdit, FaTrash, FaBook } from 'react-icons/fa';

type Kategori = {
    id: number;
    nama_kategori: string;
    buku_count: number;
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
    categories: Paginated<Kategori>;
};

export default function IndexDataKategori({ categories }: PageProps) {
    
    console.log(categories)
    const { flash } = usePage().props as any;

    const handleDelete = (id: number) => {
        if (confirm("Yakin ingin menghapus kategori ini?")) {
            router.delete(route("petugas.data-kategori.destroy", id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-[#002A8C]">
                    Data Kategori
                </h2>
            }>
            <Head title="Data Kategori" />

            <div className="py-8 px-6">

                {/* Flash Message */}
                {flash?.success && (
                    <div className="mb-6 bg-green-100 border-l-4 border-green-600 text-green-700 p-4 rounded">
                        {flash.success}
                    </div>
                )}

                {flash?.error && (
                    <div className="mb-6 bg-red-100 border-l-4 border-red-600 text-red-700 p-4 rounded">
                        {flash.error}
                    </div>
                )}

                {/* Header Card */}
                <div className="mb-8 bg-gradient-to-r from-[#002A8C] to-[#4C0182] rounded-2xl p-6 shadow-lg flex justify-between items-center">
                    <div className="flex items-center gap-4 text-white">
                        <FaTag className="text-3xl" />
                        <div>
                            <h1 className="text-2xl font-bold">Data Kategori Buku</h1>
                            <p className="text-sm opacity-90">
                                Total {categories.total} kategori tersedia
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => router.get(route("petugas.data-kategori.create"))}
                        className="bg-white text-[#002A8C] px-5 py-2 rounded-xl font-semibold hover:scale-105 transition"
                    >
                        <FaPlus className="inline mr-2" />
                        Tambah Kategori
                    </button>
                </div>

                {/* Table Card */}
                <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100">
                    <div className="overflow-x-auto">
                        <table className="min-w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">
                                        Nama Kategori
                                    </th>
                                    <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase">
                                        Jumlah Buku
                                    </th>
                                    <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100">
                                {categories.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={3} className="text-center py-12 text-gray-500">
                                            <FaTag className="mx-auto text-4xl mb-3 text-gray-300" />
                                            Belum ada kategori buku
                                        </td>
                                    </tr>
                                ) : (
                                    categories.data.map((kategori) => (
                                        <tr key={kategori.id} className="hover:bg-gray-50 transition">
                                            <td className="px-6 py-4">
                                                <span className="font-semibold text-[#002A8C]">
                                                    {kategori.nama_kategori}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4 text-center">
                                                <span className="inline-flex items-center gap-2 bg-[#002A8C]/10 text-[#002A8C] px-3 py-1 rounded-full text-sm font-semibold">
                                                    <FaBook />
                                                    {kategori.buku_count}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4 text-center">
                                                <div className="flex justify-center gap-4">

                                                    <button
                                                        onClick={() => router.get(route("petugas.data-kategori.edit", kategori.id))}
                                                        className="text-[#4C0182] hover:scale-110 transition"
                                                        title="Edit"
                                                    >
                                                        <FaEdit size={18} />
                                                    </button>

                                                    <button
                                                        onClick={() => handleDelete(kategori.id)}
                                                        disabled={kategori.buku_count > 0}
                                                        className={`${
                                                            kategori.buku_count > 0
                                                                ? 'text-gray-300 cursor-not-allowed'
                                                                : 'text-red-600 hover:scale-110'
                                                        } transition`}
                                                        title={
                                                            kategori.buku_count > 0
                                                                ? "Tidak dapat dihapus karena masih memiliki buku"
                                                                : "Hapus"
                                                        }
                                                    >
                                                        <FaTrash size={18} />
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

                {/* Pagination */}
                {categories.last_page > 1 && (
                    <div className="mt-8 flex justify-center">
                        <nav className="inline-flex rounded-xl shadow overflow-hidden">
                            {categories.links.map((link, index) => (
                                <button
                                    key={index}
                                    onClick={() => link.url && router.get(link.url)}
                                    disabled={!link.url}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                    className={`px-4 py-2 text-sm font-medium border ${
                                        link.active
                                            ? 'bg-[#002A8C] text-white border-[#002A8C]'
                                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 disabled:opacity-50'
                                    }`}
                                />
                            ))}
                        </nav>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
