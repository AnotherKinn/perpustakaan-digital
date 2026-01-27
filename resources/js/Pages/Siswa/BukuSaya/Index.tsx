// resources/js/Pages/Siswa/BukuSaya/Index.tsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { useState, useRef } from 'react';
import { FaBook, FaCalendarAlt, FaCheckCircle, FaClock, FaExclamationTriangle, FaInfoCircle, FaTimes } from 'react-icons/fa';
import DashboardFooter from '@/Components/Footer';

type Buku = {
    id: number;
    judul: string;
    penulis: string;
    tanggal_pinjam: string;
    tanggal_jatuh_tempo: string;
    status: string;
    jumlah: number;
}

type BooksProps = {
    books?: Buku[];
}

export default function BukuSaya({ books }: BooksProps) {
    const bookList = Array.isArray(books) ? books : [];

    // State untuk modal
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedBook, setSelectedBook] = useState<Buku | null>(null);
    const [newDueDate, setNewDueDate] = useState('');
    const [error, setError] = useState('');

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    const totalPages = Math.ceil(bookList.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentBooks = bookList.slice(startIndex, startIndex + itemsPerPage);

    const getStatusConfig = (type: string) => {
        switch (type) {
            case 'menunggu_validasi':
                return {
                    badgeClass: 'bg-yellow-100 text-yellow-800',
                    icon: <FaInfoCircle className="text-yellow-500" />,
                    border: 'border-l-4 border-yellow-500',
                }
            case 'dipinjam':
                return {
                    badgeClass: 'bg-blue-100 text-blue-800',
                    icon: <FaClock className="text-blue-500" />,
                    border: 'border-l-4 border-blue-500',
                };
            case 'overdue':
                return {
                    badgeClass: 'bg-red-100 text-red-800',
                    icon: <FaExclamationTriangle className="text-red-500" />,
                    border: 'border-l-4 border-red-500',
                };
            case 'completed':
                return {
                    badgeClass: 'bg-green-100 text-green-800',
                    icon: <FaCheckCircle className="text-green-500" />,
                    border: 'border-l-4 border-green-500',
                };
            default:
                return {
                    badgeClass: 'bg-gray-100 text-gray-800',
                    icon: <FaBook className="text-gray-500" />,
                    border: 'border-l-4 border-gray-300',
                };
        }
    };

    const formatDate = (dateString: string): string => {
        if (!dateString) return '-';
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    // Format status untuk tampilan
    const formatStatus = (status: string): string => {
        const map: Record<string, string> = {
            'menunggu_validasi': 'Menunggu Validasi',
            'dipinjam': 'Dipinjam',
            'overdue': 'Terlambat',
            'completed': 'Selesai',
        };
        return map[status] || status;
    };

    // Buka modal
    const openExtendModal = (book: Buku) => {
        setSelectedBook(book);
        // Set default tanggal: 7 hari dari sekarang
        const today = new Date();
        const newDate = new Date(today);
        newDate.setDate(today.getDate() + 7);
        setNewDueDate(newDate.toISOString().split('T')[0]);
        setError('');
        setIsModalOpen(true);
    };

    // Tutup modal
    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedBook(null);
        setNewDueDate('');
        setError('');
    };

    // Validasi dan simpan
    const handleSaveExtension = () => {
        if (!selectedBook) return;

        const today = new Date();
        const selectedDate = new Date(newDueDate);

        if (!newDueDate) {
            setError('Tanggal pengembalian wajib diisi.');
            return;
        }

        if (selectedDate < today) {
            setError('Tanggal pengembalian tidak boleh kurang dari hari ini.');
            return;
        }

        // Kirim ke backend
        const formData = new FormData();
        formData.append('peminjaman_id', selectedBook.id.toString());
        formData.append('tanggal_jatuh_tempo', newDueDate);

        router.post(route('siswa.perpanjang-peminjaman'), formData, {
            forceFormData: true,
            onSuccess: () => {
                closeModal();
                // Opsional: refresh halaman atau notifikasi
            },
            onError: (errors) => {
                setError(errors.tanggal_jatuh_tempo_baru || 'Terjadi kesalahan saat memperpanjang.');
            }
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Buku Saya
                </h2>
            }
        >
            <Head title="Buku Saya" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="mb-6 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-6 shadow-md flex items-center space-x-3">
                    <FaBook className="text-indigo-600 text-2xl" />
                    <h1 className="text-2xl font-bold text-gray-800">Buku Saya</h1>
                </div>

                {/* Books List */}
                <div className="space-y-4">
                    {currentBooks.length > 0 ? (
                        currentBooks.map((book) => {
                            const config = getStatusConfig(book.status);
                            return (
                                <div
                                    key={book.id}
                                    className={`bg-white rounded-xl shadow-lg p-4 ${config.border} hover:shadow-xl transition-shadow`}
                                >
                                    <div className="flex items-start space-x-4">
                                        <div className="bg-gray-50 p-3 rounded-full">
                                            {config.icon}
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-bold text-lg text-gray-800">{book.judul}</h3>
                                            <p className="text-sm text-gray-600">oleh {book.penulis}</p>
                                            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                                                <div className='flex flex-col gap-3'>
                                                    <div className='flex'>
                                                        <FaCalendarAlt className="text-gray-500 mr-1" />
                                                        <span className="text-gray-500">Dipinjam:</span>
                                                        <span className="ml-1 font-medium">{formatDate(book.tanggal_pinjam)}</span>
                                                    </div>
                                                    <div className='flex'>
                                                        <FaCalendarAlt className="text-gray-500 mr-1" />
                                                        <span className="text-gray-500">Jatuh Tempo:</span>
                                                        <span className="ml-1 font-medium">{formatDate(book.tanggal_jatuh_tempo)}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="mt-3">
                                                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${config.badgeClass}`}>
                                                    {formatStatus(book.status)}
                                                </span>
                                            </div>
                                        </div>
                                        {book.status === 'dipinjam' && (
                                            <button
                                                onClick={() => openExtendModal(book)}
                                                className="self-start px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition"
                                            >
                                                Perpanjang
                                            </button>
                                        )}
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="text-center py-12 bg-gray-50 rounded-xl">
                            <FaInfoCircle className="mx-auto text-gray-400 text-4xl mb-3" />
                            <p className="text-gray-600">Tidak ada data buku.</p>
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="mt-8 flex justify-center">
                        <nav className="inline-flex rounded-md shadow">
                            <button
                                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className={`px-4 py-2 border text-sm font-medium ${
                                    currentPage === 1
                                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                }`}
                            >
                                Previous
                            </button>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                <button
                                    key={page}
                                    onClick={() => setCurrentPage(page)}
                                    className={`px-4 py-2 border text-sm font-medium ${
                                        currentPage === page
                                            ? 'bg-blue-600 text-white border-blue-600'
                                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                    }`}
                                >
                                    {page}
                                </button>
                            ))}
                            <button
                                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages}
                                className={`px-4 py-2 border text-sm font-medium ${
                                    currentPage === totalPages
                                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                }`}
                            >
                                Next
                            </button>
                        </nav>
                    </div>
                )}

                {/* Footer Note */}
                <div className="mt-8 text-center text-sm text-gray-500">
                    Selalu kembalikan buku tepat waktu agar terhindar dari sanksi.
                </div>
            </div>

            {/* Modal Perpanjang */}
            {isModalOpen && selectedBook && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-lg w-full max-w-md">
                        {/* Header Modal */}
                        <div className="flex items-center justify-between p-5 border-b">
                            <h3 className="text-lg font-bold text-gray-800">Perpanjang Peminjaman</h3>
                            <button
                                onClick={closeModal}
                                className="text-gray-500 hover:text-gray-700"
                            >
                                <FaTimes />
                            </button>
                        </div>

                        {/* Body Modal */}
                        <div className="p-5">
                            <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                                <h4 className="font-medium text-gray-800">{selectedBook.judul}</h4>
                                <p className="text-sm text-gray-600">oleh {selectedBook.penulis}</p>
                                <p className="text-xs text-gray-500 mt-1">
                                    Dipinjam: {formatDate(selectedBook.tanggal_pinjam)} •
                                    Jatuh Tempo: {formatDate(selectedBook.tanggal_jatuh_tempo)}
                                </p>
                            </div>

                            {/* Field Tanggal Baru */}
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Tanggal Pengembalian Baru *
                                </label>
                                <input
                                    type="date"
                                    value={newDueDate}
                                    onChange={(e) => {
                                        setNewDueDate(e.target.value);
                                        setError('');
                                    }}
                                    min={new Date().toISOString().split('T')[0]}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                                {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
                            </div>

                            <p className="text-xs text-gray-500">
                                Catatan: Perpanjangan ini perlu divalidasi oleh petugas.
                            </p>
                        </div>

                        {/* Footer Modal */}
                        <div className="flex gap-3 p-5 border-t">
                            <button
                                onClick={closeModal}
                                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                            >
                                Batal
                            </button>
                            <button
                                onClick={handleSaveExtension}
                                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                            >
                                Simpan
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <DashboardFooter />
        </AuthenticatedLayout>
    );
}
