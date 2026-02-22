import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import { FormEvent } from "react";
import { FaTag, FaSave, FaTimes } from "react-icons/fa";

export default function CreateKategori() {
    const { data, setData, post, processing, errors } = useForm({
        nama_kategori: "",
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(route("admin.data-kategori.store"));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Tambah Kategori
                </h2>
            }
        >
            <Head title="Tambah Kategori" />

            <div className="max-w-3xl mx-auto mt-8">
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">

                    {/* HEADER */}
                    <div className="bg-gradient-to-r from-[#002A8C] to-[#4C0182] px-6 py-5">
                        <div className="flex items-center gap-3 text-white">
                            <FaTag className="text-xl" />
                            <div>
                                <h1 className="text-lg font-semibold">
                                    Form Tambah Kategori Buku
                                </h1>
                                <p className="text-sm text-white/80 mt-1">
                                    Tambahkan kategori untuk mengelompokkan koleksi buku.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* BODY */}
                    <form onSubmit={submit} className="p-8 space-y-6">

                        {/* NAMA KATEGORI */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Nama Kategori *
                            </label>
                            <input
                                type="text"
                                value={data.nama_kategori}
                                onChange={(e) =>
                                    setData("nama_kategori", e.target.value)
                                }
                                placeholder="Contoh: Fiksi, Sejarah, Pemrograman"
                                className={`w-full px-4 py-3 rounded-xl border transition-all duration-200
                                ${
                                    errors.nama_kategori
                                        ? "border-red-500 focus:ring-2 focus:ring-red-200"
                                        : "border-gray-300 focus:ring-2 focus:ring-[#002A8C]/30 focus:border-[#002A8C]"
                                }`}
                            />

                            {errors.nama_kategori && (
                                <p className="text-sm text-red-600 mt-2">
                                    {errors.nama_kategori}
                                </p>
                            )}
                        </div>

                        {/* BUTTON SECTION */}
                        <div className="flex justify-end gap-3 pt-4 border-t">

                            <button
                                type="button"
                                onClick={() => history.back()}
                                className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 transition flex items-center gap-2"
                            >
                                <FaTimes />
                                Batal
                            </button>

                            <button
                                type="submit"
                                disabled={processing}
                                className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#002A8C] to-[#4C0182] text-white font-medium hover:opacity-90 transition disabled:opacity-70 flex items-center gap-2"
                            >
                                <FaSave />
                                Simpan
                            </button>

                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
