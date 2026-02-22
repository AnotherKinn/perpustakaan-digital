import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import { FormEvent } from "react";
import { FaChalkboardTeacher, FaSave, FaTimes } from "react-icons/fa";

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
        post(route("admin.data-walikelas.store"));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Tambah Walikelas
                </h2>
            }
        >
            <Head title="Tambah Walikelas" />

            <div className="max-w-3xl mx-auto mt-8">
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">

                    {/* HEADER */}
                    <div className="bg-gradient-to-r from-[#002A8C] to-[#4C0182] px-6 py-5">
                        <div className="flex items-center gap-3 text-white">
                            <FaChalkboardTeacher className="text-xl" />
                            <div>
                                <h1 className="text-lg font-semibold">
                                    Form Tambah Walikelas
                                </h1>
                                <p className="text-sm text-white/80 mt-1">
                                    Isi data walikelas dan tentukan kelas yang akan dibimbing.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* BODY */}
                    <form onSubmit={submit} className="p-8 space-y-6">

                        {/* NAMA WALIKELAS */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Nama Walikelas *
                            </label>
                            <input
                                type="text"
                                value={data.nama_walikelas}
                                onChange={(e) =>
                                    setData("nama_walikelas", e.target.value)
                                }
                                placeholder="Contoh: Hermansyah, S.Kom"
                                className={`w-full px-4 py-3 rounded-xl border transition-all duration-200
                                ${
                                    errors.nama_walikelas
                                        ? "border-red-500 focus:ring-2 focus:ring-red-200"
                                        : "border-gray-300 focus:ring-2 focus:ring-[#002A8C]/30 focus:border-[#002A8C]"
                                }`}
                            />
                            {errors.nama_walikelas && (
                                <p className="text-sm text-red-600 mt-2">
                                    {errors.nama_walikelas}
                                </p>
                            )}
                        </div>

                        {/* PILIH KELAS */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Kelas *
                            </label>
                            <select
                                value={data.kelas_id}
                                onChange={(e) =>
                                    setData("kelas_id", e.target.value)
                                }
                                className={`w-full px-4 py-3 rounded-xl border transition-all duration-200
                                ${
                                    errors.kelas_id
                                        ? "border-red-500 focus:ring-2 focus:ring-red-200"
                                        : "border-gray-300 focus:ring-2 focus:ring-[#002A8C]/30 focus:border-[#002A8C]"
                                }`}
                            >
                                <option value="">Pilih Kelas</option>
                                {kelas.map((k) => (
                                    <option key={k.id} value={k.id}>
                                        {k.nama_kelas}
                                    </option>
                                ))}
                            </select>

                            {errors.kelas_id && (
                                <p className="text-sm text-red-600 mt-2">
                                    {errors.kelas_id}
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
