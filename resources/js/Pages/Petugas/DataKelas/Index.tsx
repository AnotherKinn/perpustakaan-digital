// resources/js/Pages/Petugas/DataKelas/Index.tsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { FaChalkboard, FaPlus, FaEdit, FaTrash, FaSearch, FaUserGraduate, FaUser } from 'react-icons/fa';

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

    console.log(kelas);
    const { flash } = usePage().props;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [kelas.current_page]);

    const handleDelete = (id: number) => {
        if (confirm("Yakin ingin menghapus kelas ini? Pastikan tidak ada siswa atau walikelas yang terkait.")) {
            router.delete(route("petugas.data-kelas.destroy", id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Data Kelas
                </h2>
            }
        >
            <Head title="Data Kelas" />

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
                <div className="mb-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center space-x-3">
                        <FaChalkboard className="text-green-600 text-2xl" />
                        <h1 className="text-2xl font-bold text-gray-800">Data Kelas</h1>
                    </div>
                    <button
                        onClick={() => router.get(route("petugas.data-kelas.create"))}
                        className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition flex items-center space-x-1"
                    >
                        <FaPlus className="text-sm" />
                        <span>Tambah Kelas</span>
                    </button>
                </div>

                {/* Search Bar */}
                <div className="mb-6 max-w-7xl mx-auto">
                    <div className="relative">
                        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari nama kelas..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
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
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama Kelas</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Wali Kelas</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Jumlah Siswa</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {kelas.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                            <FaChalkboard className="mx-auto text-4xl mb-3 text-gray-300" />
                                            <p>Belum ada data kelas.</p>
                                        </td>
                                    </tr>
                                ) : (
                                    kelas.data.map((k, index) => (
                                        <tr key={k.id} className="hover:bg-gray-50 transition">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {(kelas.current_page - 1) * kelas.per_page + index + 1}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                {k.nama_kelas}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {k.walikelas ? (
                                                    <div className="flex items-center">
                                                        <FaUser className="text-gray-500 mr-1" />
                                                        <span>{k.walikelas.nama_walikelas}</span>
                                                    </div>
                                                ) : (
                                                    <span className="text-gray-500">-</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                    <FaUserGraduate className="mr-1" />
                                                    {k.jumlah_siswa} Siswa
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <div className="flex space-x-3">
                                                    <button
                                                        onClick={() => router.get(route("petugas.data-kelas.edit", k.id))}
                                                        className="text-blue-600 hover:text-blue-900"
                                                        title="Edit"
                                                    >
                                                        <FaEdit />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(k.id)}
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
                {kelas.last_page > 1 && (
                    <div className="mt-6 max-w-7xl mx-auto flex justify-center">
                        <nav className="inline-flex rounded-md shadow">
                            {kelas.links.map((link, index) => (
                                <button
                                    key={index}
                                    onClick={() => link.url && router.get(link.url)}
                                    disabled={!link.url}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                    className={`px-4 py-2 border text-sm font-medium ${
                                        link.active
                                            ? 'bg-green-600 text-white border-green-600'
                                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 disabled:opacity-50'
                                    }`}
                                />
                            ))}
                        </nav>
                    </div>
                )}

                <div className="mt-8 text-center text-sm text-gray-500">
                    Kelola data kelas untuk memastikan struktur akademik tetap terorganisir.
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
