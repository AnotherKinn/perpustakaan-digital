// resources/js/Pages/Petugas/DataJurusan/Index.tsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { FaGraduationCap, FaPlus, FaEdit, FaTrash, FaSearch, FaUserGraduate } from 'react-icons/fa';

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
};

export default function IndexDataJurusan({ jurusan }: PageProps) {
    const { flash } = usePage().props;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [jurusan.current_page]);

    const handleDelete = (id: number) => {
        if (confirm("Yakin ingin menghapus jurusan ini? Pastikan tidak ada siswa yang terkait.")) {
            router.delete(route("petugas.data-jurusan.destroy", id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Data Jurusan
                </h2>
            }
        >
            <Head title="Data Jurusan" />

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
                <div className="mb-6 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center space-x-3">
                        <FaGraduationCap className="text-orange-600 text-2xl" />
                        <h1 className="text-2xl font-bold text-gray-800">Data Jurusan</h1>
                    </div>
                    <button
                        onClick={() => router.get(route("petugas.data-jurusan.create"))}
                        className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition flex items-center space-x-1"
                    >
                        <FaPlus className="text-sm" />
                        <span>Tambah Jurusan</span>
                    </button>
                </div>

                {/* Search Bar */}
                <div className="mb-6 max-w-7xl mx-auto">
                    <div className="relative">
                        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari nama jurusan..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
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
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama Jurusan</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Jumlah Siswa</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {jurusan.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                                            <FaGraduationCap className="mx-auto text-4xl mb-3 text-gray-300" />
                                            <p>Belum ada data jurusan.</p>
                                        </td>
                                    </tr>
                                ) : (
                                    jurusan.data.map((j, index) => (
                                        <tr key={j.id} className="hover:bg-gray-50 transition">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {(jurusan.current_page - 1) * jurusan.per_page + index + 1}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                {j.nama_jurusan}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                                                    <FaUserGraduate className="mr-1" />
                                                    {j.jumlah_siswa} Siswa
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <div className="flex space-x-3">
                                                    <button
                                                        onClick={() => router.get(route("petugas.data-jurusan.edit", j.id))}
                                                        className="text-blue-600 hover:text-blue-900"
                                                        title="Edit"
                                                    >
                                                        <FaEdit />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(j.id)}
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
                {jurusan.last_page > 1 && (
                    <div className="mt-6 max-w-7xl mx-auto flex justify-center">
                        <nav className="inline-flex rounded-md shadow">
                            {jurusan.links.map((link, index) => (
                                <button
                                    key={index}
                                    onClick={() => link.url && router.get(link.url)}
                                    disabled={!link.url}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                    className={`px-4 py-2 border text-sm font-medium ${
                                        link.active
                                            ? 'bg-orange-600 text-white border-orange-600'
                                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 disabled:opacity-50'
                                    }`}
                                />
                            ))}
                        </nav>
                    </div>
                )}

                <div className="mt-8 text-center text-sm text-gray-500">
                    Kelola data jurusan untuk memastikan konsistensi informasi akademik.
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
