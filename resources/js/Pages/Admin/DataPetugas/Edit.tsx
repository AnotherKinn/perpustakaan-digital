import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import { FormEvent } from "react";

type DataPetugas = {
    id: number;
    nama: string;
    username: string;
};

type Props = {
    petugas: DataPetugas;
};

export default function EditPetugas({ petugas }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        nama: petugas.nama,
        username: petugas.username,
        password: "",
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        put(route("admin.data-petugas.update", petugas.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Edit Petugas
                </h2>
            }
        >
            <Head title="Edit Petugas" />

            <div className="max-w-3xl mx-auto mt-8">
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">

                    {/* HEADER */}
                    <div className="bg-gradient-to-r from-[#4C0182] to-[#002A8C] px-6 py-5">
                        <h1 className="text-white text-lg font-semibold">
                            Form Edit Petugas
                        </h1>
                        <p className="text-white/80 text-sm mt-1">
                            Perbarui data petugas dengan benar.
                        </p>
                    </div>

                    <form onSubmit={submit} className="p-8 space-y-6">

                        {/* NAMA */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Nama Petugas *
                            </label>
                            <input
                                type="text"
                                value={data.nama}
                                onChange={(e) => setData("nama", e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#002A8C]/30 focus:border-[#002A8C]"
                            />
                            {errors.nama && (
                                <p className="text-sm text-red-600 mt-2">
                                    {errors.nama}
                                </p>
                            )}
                        </div>

                        {/* USERNAME */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Username / NIP *
                            </label>
                            <input
                                type="text"
                                value={data.username}
                                onChange={(e) => setData("username", e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#002A8C]/30 focus:border-[#002A8C]"
                            />
                            {errors.username && (
                                <p className="text-sm text-red-600 mt-2">
                                    {errors.username}
                                </p>
                            )}
                        </div>

                        {/* PASSWORD */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Password (Kosongkan jika tidak diubah)
                            </label>
                            <input
                                type="password"
                                value={data.password}
                                onChange={(e) => setData("password", e.target.value)}
                                placeholder="********"
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#002A8C]/30 focus:border-[#002A8C]"
                            />
                            {errors.password && (
                                <p className="text-sm text-red-600 mt-2">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        {/* BUTTON */}
                        <div className="flex justify-end gap-3 pt-4 border-t">
                            <button
                                type="button"
                                onClick={() => history.back()}
                                className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 transition"
                            >
                                Batal
                            </button>

                            <button
                                type="submit"
                                disabled={processing}
                                className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#4C0182] to-[#002A8C] text-white font-medium hover:opacity-90 transition disabled:opacity-70"
                            >
                                Perbarui
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
