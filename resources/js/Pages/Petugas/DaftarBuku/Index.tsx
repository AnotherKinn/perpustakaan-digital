// resources/js/Pages/Petugas/DaftarBuku/Index.tsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { FaBook, FaPlus, FaEdit, FaTrash, FaSearch } from 'react-icons/fa';

type Category = {
    id: number;
    nama_kategori: string;
};

type Buku = {
    id: number;
    judul: string;
    penulis: string;
    penerbit: string;
    tahun_terbit: number;
    isbn: string;
    deskripsi: string | null;
    kategori: Category | null;
    stok: number;
    status: string;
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
    books: Paginated<Buku>;
};

export default function IndexDaftarBukuPetugas({ books }: PageProps) {
    const { flash } = usePage().props;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [books.current_page]);

    const handleDelete = (id: number) => {
        if (confirm("Yakin ingin menghapus buku ini? Tindakan ini tidak bisa dikembalikan.")) {
            router.delete(route("petugas.data-buku.destroy", id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Data Buku
                </h2>
            }
        >
            <Head title="Data Buku" />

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
                <div className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center space-x-3">
                        <FaBook className="text-blue-600 text-2xl" />
                        <h1 className="text-2xl font-bold text-gray-800">Data Buku Perpustakaan</h1>
                    </div>
                    <button
                        onClick={() => router.get(route("petugas.data-buku.create"))}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition flex items-center space-x-1"
                    >
                        <FaPlus className="text-sm" />
                        <span>Tambah Buku</span>
                    </button>
                </div>

                {/* Search Bar */}
                <div className="mb-6 max-w-7xl mx-auto">
                    <div className="relative">
                        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari judul, penulis, atau ISBN..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden max-w-7xl mx-auto">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">No</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Judul</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Penulis</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Penerbit</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tahun</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ISBN</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kategori</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stok</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {books.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={8} className="px-6 py-12 text-center text-gray-500">
                                            <FaBook className="mx-auto text-4xl mb-3 text-gray-300" />
                                            <p>Belum ada data buku.</p>
                                        </td>
                                    </tr>
                                ) : (
                                    books.data.map((buku, index) => (
                                        <tr key={buku.id} className="hover:bg-gray-50 transition">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {(books.current_page - 1) * books.per_page + index + 1}
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="font-medium text-gray-900">{buku.judul}</p>
                                                {buku.deskripsi && (
                                                    <p className="text-xs text-gray-500 mt-1 line-clamp-1">{buku.deskripsi}</p>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{buku.penulis}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{buku.penerbit}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{buku.tahun_terbit}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{buku.isbn}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                {buku.kategori ? (
                                                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                        {buku.kategori.nama_kategori}
                                                    </span>
                                                ) : (
                                                    <span className="text-gray-500">-</span>
                                                )}
                                            </td>
                                            {
                                                buku.stok === 0 ? (
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                                            Habis
                                                        </span>
                                                    </td>
                                                ) : (
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                            {buku.stok} Eksemplar
                                                        </span>
                                                    </td>
                                                )
                                            }
                                            <td>
                                                {buku.status === "disetujui" ? (
                                                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                        Disetujui
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                                        Sedang Diajukan
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                {buku.status !== "disetujui" ? (
                                                     <div className="flex space-x-3">
                                                    <button
                                                        onClick={() => router.get(route("petugas.data-buku.edit", buku.id))}
                                                        className="text-blue-600 hover:text-blue-900"
                                                        title="Edit"
                                                    >
                                                        <FaEdit />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(buku.id)}
                                                        className="text-red-600 hover:text-red-900"
                                                        title="Hapus"
                                                    >
                                                        <FaTrash />
                                                    </button>
                                                </div>
                                                ) : (
                                                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                        -
                                                    </span>
                                                )}

                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Pagination */}
                {books.last_page > 1 && (
                    <div className="mt-6 max-w-7xl mx-auto flex justify-center">
                        <nav className="inline-flex rounded-md shadow">
                            {books.links.map((link, index) => (
                                <button
                                    key={index}
                                    onClick={() => link.url && router.get(link.url)}
                                    disabled={!link.url}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                    className={`px-4 py-2 border text-sm font-medium ${
                                        link.active
                                            ? 'bg-blue-600 text-white border-blue-600'
                                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 disabled:opacity-50'
                                    }`}
                                />
                            ))}
                        </nav>
                    </div>
                )}

                <div className="mt-8 text-center text-sm text-gray-500">
                    Kelola koleksi buku perpustakaan secara berkala untuk memastikan ketersediaan informasi yang akurat.
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
