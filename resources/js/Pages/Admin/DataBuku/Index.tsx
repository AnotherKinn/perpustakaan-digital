// resources/js/Pages/Admin/DaftarBuku/Index.tsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { FaBook, FaPlus, FaEdit, FaTrash, FaSearch, FaInfoCircle, FaTimes } from 'react-icons/fa';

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
    cover: string | null; // ✅ tambahkan ini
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
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedBook, setSelectedBook] = useState<Buku | null>(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [books.current_page]);

    const handleDelete = (id: number) => {
        if (confirm("Yakin ingin menghapus buku ini? Tindakan ini tidak bisa dikembalikan.")) {
            router.delete(route("admin.data-buku.destroy", id));
        }
    };

    const openDetailModal = (book: Buku) => {
        setSelectedBook(book);
        setIsModalOpen(true);
    };

    const closeDetailModal = () => {
        setIsModalOpen(false);
        setSelectedBook(null);
    };

    const formatDate = (year: number): string => {
        return year.toString();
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
                        onClick={() => router.get(route("admin.data-buku.create"))}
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
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cover</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">No</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Judul</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Penulis</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Penerbit</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tahun</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ISBN</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kategori</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stok</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {books.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={10} className="px-6 py-12 text-center text-gray-500">
                                            <FaBook className="mx-auto text-4xl mb-3 text-gray-300" />
                                            <p>Belum ada data buku.</p>
                                        </td>
                                    </tr>
                                ) : (
                                    books.data.map((buku, index) => (
                                        <tr key={buku.id} className="hover:bg-gray-50 transition">
                                            {/* Cover Column */}
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                {buku.cover ? (
                                                    <img
                                                        src={`/storage/${buku.cover}`}
                                                        alt={buku.judul}
                                                        className="w-12 h-16 object-cover rounded cursor-pointer hover:opacity-75"
                                                        onClick={() => openDetailModal(buku)}
                                                        onError={(e) => {
                                                            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/48x64/CCCCCC/FFFFFF?text=No+Cover';
                                                        }}
                                                    />
                                                ) : (
                                                    <div
                                                        className="w-12 h-16 bg-gray-200 rounded flex items-center justify-center cursor-pointer hover:bg-gray-300"
                                                        onClick={() => openDetailModal(buku)}
                                                    >
                                                        <FaBook className="text-gray-500 text-xs" />
                                                    </div>
                                                )}
                                            </td>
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
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatDate(buku.tahun_terbit)}</td>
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
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                {buku.stok === 0 ? (
                                                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                                        Habis
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                        {buku.stok} Eksemplar
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <div className="flex items-center space-y-2">
                                                    {/* <button
                                                        onClick={() => openDetailModal(buku)}
                                                        className="text-purple-600 hover:text-purple-900 text-xs flex items-center"
                                                        title="Lihat Detail"
                                                    >
                                                        <FaInfoCircle className="mr-1" /> Detail
                                                    </button> */}
                                                    <button
                                                        onClick={() => router.get(route("admin.data-buku.edit", buku.id))}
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

            {/* Modal Detail Buku */}
            {isModalOpen && selectedBook && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl">
                        {/* Header Modal */}
                        <div className="flex items-center justify-between p-5 border-b">
                            <h3 className="text-lg font-bold text-gray-800">Detail Buku</h3>
                            <button
                                onClick={closeDetailModal}
                                className="text-gray-500 hover:text-gray-700"
                            >
                                <FaTimes />
                            </button>
                        </div>

                        {/* Body Modal */}
                        <div className="p-5">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* Cover Besar */}
                                <div className="md:col-span-1">
                                    {selectedBook.cover ? (
                                        <img
                                            src={`/storage/${selectedBook.cover}`}
                                            alt={selectedBook.judul}
                                            className="w-full h-64 object-cover rounded-lg shadow"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/200x300/CCCCCC/FFFFFF?text=No+Cover';
                                            }}
                                        />
                                    ) : (
                                        <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                                            <FaBook className="text-gray-500 text-4xl" />
                                        </div>
                                    )}
                                </div>

                                {/* Info Buku */}
                                <div className="md:col-span-2 space-y-4">
                                    <div>
                                        <h4 className="font-bold text-lg text-gray-800">{selectedBook.judul}</h4>
                                        <p className="text-gray-600">oleh {selectedBook.penulis}</p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-sm text-gray-600">Penerbit</p>
                                            <p className="font-medium">{selectedBook.penerbit}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600">Tahun Terbit</p>
                                            <p className="font-medium">{formatDate(selectedBook.tahun_terbit)}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600">ISBN</p>
                                            <p className="font-medium">{selectedBook.isbn}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600">Stok</p>
                                            <p className="font-medium">
                                                {selectedBook.stok === 0 ? (
                                                    <span className="text-red-600">Habis</span>
                                                ) : (
                                                    <span>{selectedBook.stok} eksemplar</span>
                                                )}
                                            </p>
                                        </div>
                                    </div>

                                    {selectedBook.kategori && (
                                        <div>
                                            <p className="text-sm text-gray-600">Kategori</p>
                                            <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                                                {selectedBook.kategori.nama_kategori}
                                            </span>
                                        </div>
                                    )}

                                    {selectedBook.deskripsi && (
                                        <div>
                                            <p className="text-sm text-gray-600">Deskripsi</p>
                                            <p className="text-gray-800 mt-1">{selectedBook.deskripsi}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Footer Modal */}
                        <div className="p-5 border-t">
                            <button
                                onClick={closeDetailModal}
                                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                            >
                                Tutup
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
