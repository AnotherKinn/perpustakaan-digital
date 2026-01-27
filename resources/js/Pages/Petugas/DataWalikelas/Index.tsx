// resources/js/Pages/Petugas/DataWalikelas/Index.tsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { FaUser, FaPlus, FaEdit, FaTrash, FaSearch, FaChalkboardTeacher } from 'react-icons/fa';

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
    const { flash } = usePage().props;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [walikelas.current_page]);

    const handleDelete = (id: number) => {
        if (confirm("Yakin ingin menghapus data walikelas ini?")) {
            router.delete(route("petugas.data-walikelas.destroy", id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Data Walikelas
                </h2>
            }
        >
            <Head title="Data Walikelas" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">
                {/* Flash Message */}
                {/* {flash && (
                    <div className="mb-6 max-w-7xl mx-auto">
                        <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded">
                            {flash}
                        </div>
                    </div>
                )} */}

                {/* Header Section */}
                <div className="mb-6 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center space-x-3">
                        <FaChalkboardTeacher className="text-purple-600 text-2xl" />
                        <h1 className="text-2xl font-bold text-gray-800">Data Walikelas</h1>
                    </div>
                    <button
                        onClick={() => router.get(route("petugas.data-walikelas.create"))}
                        className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition flex items-center space-x-1"
                    >
                        <FaPlus className="text-sm" />
                        <span>Tambah Walikelas</span>
                    </button>
                </div>

                {/* Search Bar */}
                <div className="mb-6 max-w-7xl mx-auto">
                    <div className="relative">
                        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari nama walikelas atau kelas..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama Walikelas</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kelas</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {walikelas.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                                            <FaUser className="mx-auto text-4xl mb-3 text-gray-300" />
                                            <p>Belum ada data walikelas.</p>
                                        </td>
                                    </tr>
                                ) : (
                                    walikelas.data.map((wali, index) => (
                                        <tr key={wali.id} className="hover:bg-gray-50 transition">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {(walikelas.current_page - 1) * walikelas.per_page + index + 1}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {wali.nama_walikelas}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                {wali.kelas ? (
                                                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                                                        {wali.kelas.nama_kelas}
                                                    </span>
                                                ) : (
                                                    <span className="text-gray-500">-</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <div className="flex space-x-3">
                                                    <button
                                                        onClick={() => router.get(route("petugas.data-walikelas.edit", wali.id))}
                                                        className="text-blue-600 hover:text-blue-900"
                                                        title="Edit"
                                                    >
                                                        <FaEdit />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(wali.id)}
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
                {walikelas.last_page > 1 && (
                    <div className="mt-6 max-w-7xl mx-auto flex justify-center">
                        <nav className="inline-flex rounded-md shadow">
                            {walikelas.links.map((link, index) => (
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
                    Kelola data walikelas untuk memastikan informasi kelas selalu akurat.
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
