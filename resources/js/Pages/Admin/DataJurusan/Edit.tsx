import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import { FormEvent } from "react";
import { FaGraduationCap } from "react-icons/fa";

type Jurusan = {
    id: number;
    nama_jurusan: string;
};

type Props = {
    jurusan: Jurusan;
};

export default function EditJurusan({ jurusan }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        nama_jurusan: jurusan.nama_jurusan,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        put(route("admin.data-jurusan.update", jurusan.id));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold text-gray-800">Edit Jurusan</h2>}
        >
            <Head title="Edit Jurusan" />

            <div className="max-w-3xl mx-auto mt-8">
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">

                    <div className="bg-gradient-to-r from-[#4C0182] to-[#002A8C] px-6 py-5">
                        <h1 className="text-white text-lg font-semibold">
                            Form Edit Jurusan
                        </h1>
                    </div>

                    <form onSubmit={submit} className="p-8 space-y-6">

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Nama Jurusan *
                            </label>
                            <input
                                type="text"
                                value={data.nama_jurusan}
                                onChange={(e) =>
                                    setData("nama_jurusan", e.target.value)
                                }
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#002A8C]/30 focus:border-[#002A8C]"
                            />
                            {errors.nama_jurusan && (
                                <p className="text-sm text-red-600 mt-2">
                                    {errors.nama_jurusan}
                                </p>
                            )}
                        </div>

                        <div className="flex justify-end gap-3 pt-4 border-t">
                            <button
                                type="button"
                                onClick={() => history.back()}
                                className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100"
                            >
                                Batal
                            </button>

                            <button
                                type="submit"
                                disabled={processing}
                                className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#4C0182] to-[#002A8C] text-white"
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
