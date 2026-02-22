import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import { FormEvent } from "react";

export default function CreatePetugas() {
    const { data, setData, post, processing, errors } = useForm({
        nama: "",
        username: "",
        password: "",
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(route("admin.data-petugas.store"));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Tambah Petugas
                </h2>
            }
        >
            <Head title="Tambah Petugas" />

            <div className="max-w-3xl mx-auto mt-8">
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">

                    {/* HEADER */}
                    <div className="bg-gradient-to-r from-[#002A8C] to-[#4C0182] px-6 py-5">
                        <h1 className="text-white text-lg font-semibold">
                            Form Tambah Petugas
                        </h1>
                        <p className="text-white/80 text-sm mt-1">
                            Pastikan data petugas diisi dengan benar.
                        </p>
                    </div>

                    {/* BODY */}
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
                                placeholder="Contoh: Hermansyah S.Kom"
                                className={`w-full px-4 py-3 rounded-xl border transition-all duration-200
                                ${
                                    errors.nama
                                        ? "border-red-500 focus:ring-2 focus:ring-red-200"
                                        : "border-gray-300 focus:ring-2 focus:ring-[#002A8C]/30 focus:border-[#002A8C]"
                                }`}
                            />
                            {errors.nama && (
                                <p className="text-sm text-red-600 mt-2">
                                    {errors.nama}
                                </p>
                            )}
                        </div>

                        {/* USERNAME / NIP */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Username / NIP *
                            </label>
                            <input
                                type="text"
                                value={data.username}
                                onChange={(e) => setData("username", e.target.value)}
                                placeholder="Contoh: 1234567890"
                                className={`w-full px-4 py-3 rounded-xl border transition-all duration-200
                                ${
                                    errors.username
                                        ? "border-red-500 focus:ring-2 focus:ring-red-200"
                                        : "border-gray-300 focus:ring-2 focus:ring-[#002A8C]/30 focus:border-[#002A8C]"
                                }`}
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
                                Password *
                            </label>
                            <input
                                type="password"
                                value={data.password}
                                onChange={(e) => setData("password", e.target.value)}
                                placeholder="Masukkan password"
                                className={`w-full px-4 py-3 rounded-xl border transition-all duration-200
                                ${
                                    errors.password
                                        ? "border-red-500 focus:ring-2 focus:ring-red-200"
                                        : "border-gray-300 focus:ring-2 focus:ring-[#002A8C]/30 focus:border-[#002A8C]"
                                }`}
                            />
                            {errors.password && (
                                <p className="text-sm text-red-600 mt-2">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        {/* BUTTONS */}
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
                                className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#002A8C] to-[#4C0182] text-white font-medium hover:opacity-90 transition disabled:opacity-70"
                            >
                                Simpan
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
