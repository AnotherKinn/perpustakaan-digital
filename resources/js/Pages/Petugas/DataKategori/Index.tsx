// resources/js/Pages/Petugas/DataKategori/Index.tsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, usePage } from '@inertiajs/react';
import { FaTag, FaPlus, FaEdit, FaTrash } from 'react-icons/fa';

type Kategori = {
    id: number;
    nama_kategori: string;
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
    const { flash } = usePage().props;

    const handleDelete = (id: number) => {
        if (confirm("Yakin ingin menghapus kategori ini?")) {
            router.delete(route("petugas.data-kategori.destroy", id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Data Kategori
                </h2>
            }>
            <Head title="Data Kategori" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">
                {/* Flash Message */}
                {/* {flash?.success && (
                    <div className="mb-6 max-w-7xl mx-auto">
                        <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded">
                            {flash.success}
                        </div>
                    </div>
                )} */}

                {/* Header Section */}
                <div className="mb-6 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 shadow-md flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <FaTag className="text-purple-600 text-2xl" />
                        <h1 className="text-2xl font-bold text-gray-800">Data Kategori Buku</h1>
                    </div>
                    <button
                        onClick={() => router.get(route("petugas.data-kategori.create"))}
                        className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition flex items-center space-x-1"
                    >
                        <FaPlus className="text-sm" />
                        <span>Tambah Kategori</span>
                    </button>
                </div>

                {/* Table */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        ID
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Nama Kategori
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {categories.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={3} className="px-6 py-12 text-center text-gray-500">
                                            <FaTag className="mx-auto text-4xl mb-3 text-gray-300" />
                                            <p>Belum ada kategori buku</p>
                                        </td>
                                    </tr>
                                ) : (
                                    categories.data.map((kategori) => (
                                        <tr key={kategori.id} className="hover:bg-gray-50 transition">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {kategori.id}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                                                    {kategori.nama_kategori}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <div className="flex space-x-3">
                                                    <button
                                                        onClick={() => router.get(route("petugas.data-kategori.edit", kategori.id))}
                                                        className="text-blue-600 hover:text-blue-900"
                                                        title="Edit"
                                                    >
                                                        <FaEdit />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(kategori.id)}
                                                        className="text-red-600 hover:text-red-900"
                                                        title="Hapus"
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

                {/* Pagination */}
                {categories.last_page > 1 && (
                    <div className="mt-6 flex justify-center">
                        <nav className="inline-flex rounded-md shadow">
                            {categories.links.map((link, index) => (
                                <button
                                    key={index}
                                    onClick={() => link.url && router.get(link.url)}
                                    disabled={!link.url}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                    className={`px-4 py-2 border text-sm font-medium ${
                                        link.active
                                            ? 'bg-purple-600 text-white border-purple-600'
                                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 disabled:opacity-50'
                                    }`}
                                />
                            ))}
                        </nav>
                    </div>
                )}

                <div className="mt-8 text-center text-sm text-gray-500">
                    Kelola kategori buku untuk memudahkan pengelompokan dan pencarian.
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
