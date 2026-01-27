// resources/js/Pages/Petugas/DataKelas/Create.tsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import { FaChalkboard, FaSave, FaTimes } from 'react-icons/fa';

export default function CreateKelas() {
    const { data, setData, post, processing, errors } = useForm({
        nama_kelas: "",
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(route("petugas.data-kelas.store"));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Tambah Kelas
                </h2>
            }
        >
            <Head title="Tambah Kelas" />

            <div className="py-6 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
                {/* Header */}
                <div className="mb-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 shadow-md flex items-center space-x-3">
                    <FaChalkboard className="text-green-600 text-2xl" />
                    <h1 className="text-2xl font-bold text-gray-800">Tambah Kelas</h1>
                </div>

                {/* Form */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                    <form onSubmit={submit}>
                        <div className="grid grid-cols-1 gap-6">
                            {/* Nama Kelas */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Nama Kelas *
                                </label>
                                <input
                                    type="text"
                                    placeholder="Contoh: 11 PPLG 2"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    value={data.nama_kelas}
                                    onChange={(e) => setData("nama_kelas", e.target.value)}
                                />
                                {errors.nama_kelas && <p className="mt-1 text-sm text-red-600">{errors.nama_kelas}</p>}
                            </div>
                        </div>

                        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-end">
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
                                <span>Simpan</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
