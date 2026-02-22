import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import { FormEvent } from "react";
import { FaChalkboardTeacher } from "react-icons/fa";

type Kelas = {
    id: number;
    nama_kelas: string;
};

type Walikelas = {
    id: number;
    nama_walikelas: string;
    kelas_id: number;
};

type Props = {
    walikelas: Walikelas;
    kelas: Kelas[];
};

export default function EditWalikelas({ walikelas, kelas }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        nama_walikelas: walikelas.nama_walikelas,
        kelas_id: String(walikelas.kelas_id),
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        put(route("petugas.data-walikelas.update", walikelas.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800">
                    Edit Data Walikelas
                </h2>
            }
        >
            <Head title="Edit Walikelas" />

            <div className="max-w-3xl mx-auto mt-8">

                {/* CARD CONTAINER */}
                <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">

                    {/* HERO HEADER (Signature Branding) */}
                    <div className="bg-gradient-to-r from-[#002A8C] to-[#4C0182] px-6 py-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-white/20 p-3 rounded-xl">
                                <FaChalkboardTeacher className="text-white text-xl" />
                            </div>
                            <div>
                                <h1 className="text-white text-lg font-semibold">
                                    Form Edit Walikelas
                                </h1>
                                <p className="text-white/80 text-sm">
                                    Perbarui informasi walikelas dengan benar dan teliti.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* FORM */}
                    <form onSubmit={submit} className="p-8 space-y-6">

                        {/* Nama Walikelas */}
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
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#002A8C]/30 focus:border-[#002A8C] transition"
                                placeholder="Masukkan nama walikelas"
                            />
                            {errors.nama_walikelas && (
                                <p className="text-sm text-red-600 mt-2">
                                    {errors.nama_walikelas}
                                </p>
                            )}
                        </div>

                        {/* Pilih Kelas */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Kelas *
                            </label>
                            <select
                                value={data.kelas_id}
                                onChange={(e) =>
                                    setData("kelas_id", e.target.value)
                                }
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#002A8C]/30 focus:border-[#002A8C] transition"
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

                        {/* ACTION BUTTON */}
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
                                Perbarui Data
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
