import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import { FormEvent } from "react";
import { FaTag } from "react-icons/fa";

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
        put(route("admin.data-kategori.update", kategori.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Edit Data Kategori
                </h2>
            }
        >
            <Head title="Edit Kategori" />

            <div className="max-w-3xl mx-auto mt-8">
                <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">

                    {/* 🔷 HERO SIGNATURE */}
                    <div className="bg-gradient-to-r from-[#002A8C] to-[#4C0182] px-6 py-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-white/20 p-3 rounded-xl">
                                <FaTag className="text-white text-lg" />
                            </div>
                            <div>
                                <h1 className="text-white text-lg font-semibold">
                                    Form Edit Kategori
                                </h1>
                                <p className="text-white/80 text-sm">
                                    Perbarui kategori buku sesuai kebutuhan sistem.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* FORM */}
                    <form onSubmit={submit} className="p-8 space-y-6">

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
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#002A8C]/30 focus:border-[#002A8C] transition"
                            />
                            {errors.nama_kategori && (
                                <p className="text-sm text-red-600 mt-2">
                                    {errors.nama_kategori}
                                </p>
                            )}
                        </div>

                        {/* BUTTON */}
                        <div className="flex justify-end gap-3 pt-6 border-t">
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
                                Perbarui Kategori
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
