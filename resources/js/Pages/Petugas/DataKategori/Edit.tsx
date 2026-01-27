// resources/js/Pages/Petugas/DataKategori/Edit.tsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import { FaTag, FaSave, FaTimes } from 'react-icons/fa';

type Kategori = {
    id: number;
    nama_kategori: string;
};

type Props = {
    kategori: Kategori;
};

export default function EditKategori({ kategori }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        nama_kategori: kategori.nama_kategori,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        put(route("petugas.data-kategori.update", kategori.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Edit Kategori
                </h2>
            }
        >
            <Head title="Edit Kategori" />

            <div className="py-6 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
                {/* Header */}
                <div className="mb-6 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 shadow-md flex items-center space-x-3">
                    <FaTag className="text-purple-600 text-2xl" />
                    <h1 className="text-2xl font-bold text-gray-800">Edit Kategori</h1>
                </div>

                {/* Form */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                    <form onSubmit={submit}>
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Nama Kategori
                            </label>
                            <input
                                type="text"
                                placeholder="Contoh: Fiksi, Sejarah, Pemrograman"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                value={data.nama_kategori}
                                onChange={(e) => setData("nama_kategori", e.target.value)}
                            />
                            {errors.nama_kategori && (
                                <p className="mt-2 text-sm text-red-600">{errors.nama_kategori}</p>
                            )}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 justify-end">
                            <button
                                type="button"
                                onClick={() => history.back()}
                                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center space-x-1"
                            >
                                <FaTimes className="text-sm" />
                                <span>Batal</span>
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center space-x-1 disabled:opacity-75"
                                disabled={processing}
                            >
                                <FaSave className="text-sm" />
                                <span>Perbarui</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
