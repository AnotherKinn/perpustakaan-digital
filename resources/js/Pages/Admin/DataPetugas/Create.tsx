// resources/js/Pages/Petugas/DataJurusan/Create.tsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import { FaGraduationCap, FaSave, FaTimes } from 'react-icons/fa';

export default function CreateJurusan() {
    const { data, setData, post, processing, errors } = useForm({
        nama: "",
        username: "",
        password: "",
    });
    console.info(useForm)

    const submit = (e: FormEvent) => {
        e.preventDefault();
        console.log(data.nama, data.username, data.password)
        post(route("admin.data-petugas.store"));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Tambah Petugas
                </h2>
            }
        >
            <Head title="Tambah Data Petugas" />

            <div className="py-6 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
                {/* Header */}
                <div className="mb-6 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 shadow-md flex items-center space-x-3">
                    <FaGraduationCap className="text-orange-600 text-2xl" />
                    <h1 className="text-2xl font-bold text-gray-800">Tambah Petugas</h1>
                </div>

                {/* Form */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                    <form onSubmit={submit}>
                        <div className="grid grid-cols-1 gap-6 mb-2">
                            {/* Nama Petugas */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Nama Petugas *
                                </label>
                                <input
                                    type="text"
                                    placeholder="Contoh: Hermansyah S.Kom"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                    value={data.nama}
                                    onChange={(e) => setData("nama", e.target.value)}
                                />
                                {errors.nama && <p className="mt-1 text-sm text-red-600">{errors.nama}</p>}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-6 mb-2">
                            {/* NIP */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    NIP *
                                </label>
                                <input
                                    type="text"
                                    placeholder="Contoh: 1234567890"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                    value={data.username}
                                    onChange={(e) => setData("username", e.target.value)}
                                />
                                {errors.username && <p className="mt-1 text-sm text-red-600">{errors.username}</p>}
                            </div>
                        </div>

                           <div className="grid grid-cols-1 gap-6 mb-2">
                            {/* Password */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Password Petugas *
                                </label>
                                <input
                                    type="password"
                                    placeholder="Contoh: PPLG"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                    value={data.password}
                                    onChange={(e) => setData("password", e.target.value)}
                                />
                                {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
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
                                className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg flex items-center space-x-1 disabled:opacity-75"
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
