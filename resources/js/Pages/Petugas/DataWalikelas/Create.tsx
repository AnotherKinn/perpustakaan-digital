// resources/js/Pages/Petugas/DataWalikelas/Create.tsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import { FaChalkboardTeacher, FaSave, FaTimes } from 'react-icons/fa';

type Kelas = {
    id: number;
    nama_kelas: string;
};

type Props = {
    kelas: Kelas[];
};

export default function CreateWalikelas({ kelas }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        nama_walikelas: "",
        kelas_id: "",
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(route("petugas.data-walikelas.store"));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Tambah Walikelas
                </h2>
            }
        >
            <Head title="Tambah Walikelas" />

            <div className="py-6 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
                {/* Header */}
                <div className="mb-6 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 shadow-md flex items-center space-x-3">
                    <FaChalkboardTeacher className="text-purple-600 text-2xl" />
                    <h1 className="text-2xl font-bold text-gray-800">Tambah Walikelas</h1>
                </div>

                {/* Form */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                    <form onSubmit={submit}>
                        <div className="grid grid-cols-1 gap-6">
                            {/* Nama Walikelas */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Nama Walikelas *
                                </label>
                                <input
                                    type="text"
                                    placeholder="Contoh: Hermansyah, S.Kom"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    value={data.nama_walikelas}
                                    onChange={(e) => setData("nama_walikelas", e.target.value)}
                                />
                                {errors.nama_walikelas && <p className="mt-1 text-sm text-red-600">{errors.nama_walikelas}</p>}
                            </div>

                            {/* Kelas */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Kelas *
                                </label>
                                <select
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    value={data.kelas_id}
                                    onChange={(e) => setData("kelas_id", e.target.value)}
                                >
                                    <option value="">Pilih Kelas</option>
                                    {kelas.map((k) => (
                                        <option key={k.id} value={k.id}>
                                            {k.nama_kelas}
                                        </option>
                                    ))}
                                </select>
                                {errors.kelas_id && <p className="mt-1 text-sm text-red-600">{errors.kelas_id}</p>}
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
                                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center space-x-1 disabled:opacity-75"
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
