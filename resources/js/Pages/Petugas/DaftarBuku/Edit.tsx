// resources/js/Pages/Petugas/DaftarBuku/Edit.tsx
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router, useForm } from "@inertiajs/react";
import { FormEvent, useRef, useState, useEffect } from "react";
import { FaBook, FaSave, FaTimes, FaImage } from "react-icons/fa";

type Category = {
    id: number;
    nama_kategori: string;
};

type Buku = {
    id: number;
    judul: string;
    penulis: string;
    penerbit: string;
    tahun_terbit: number;
    isbn: string;
    kategori_id: number;
    deskripsi: string | null;
    cover: string | null; // ✅ tambahkan ini
    stok: number; // ✅ tambahkan ini
};

type Props = {
    buku: Buku;
    categories: Category[];
};

export default function EditBuku({ buku, categories }: Props) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [step, setStep] = useState<number>(1);
    const [coverPreview, setCoverPreview] = useState<string | null>(null);
    const [newCoverFile, setNewCoverFile] = useState<File | null>(null);

    const nextStep = () => setStep(2);
    const prevStep = () => setStep(1);

    // Initialize preview from existing cover
    useEffect(() => {
        if (buku.cover) {
            // Asumsikan asset() atau Storage::url() menghasilkan URL lengkap
            // Jika menggunakan Laravel + public disk, biasanya: /storage/covers/...
            setCoverPreview(`/storage/${buku.cover}`);
        }
    }, [buku.cover]);

    const { data, setData, put, processing, errors } = useForm({
        judul: buku.judul,
        cover: buku.cover,
        penulis: buku.penulis,
        penerbit: buku.penerbit,
        tahun_terbit: buku.tahun_terbit ? String(buku.tahun_terbit) : "",
        isbn: buku.isbn,
        kategori_id: buku.kategori_id ? String(buku.kategori_id) : "",
        deskripsi: buku.deskripsi || "",
        stok: buku.stok || 0, // ✅ inisialisasi stok
        _method: "PUT", // opsional, jika backend butuh
    });

    console.log("Data buku", buku);

    const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const validTypes = [
                "image/png",
                "image/jpeg",
                "image/jpg",
                "image/svg+xml",
            ];
            if (!validTypes.includes(file.type)) {
                alert(
                    "Format file tidak didukung. Harap unggah PNG, JPG, JPEG, atau SVG.",
                );
                if (fileInputRef.current) fileInputRef.current.value = "";
                return;
            }
            setNewCoverFile(file);
            const reader = new FileReader();
            reader.onload = (ev) => {
                setCoverPreview(ev.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleStokChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setData("stok", value === "" ? 0 : Number(value));
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("judul", data.judul);
        formData.append("penulis", data.penulis);
        formData.append("penerbit", data.penerbit);
        formData.append("tahun_terbit", data.tahun_terbit);
        formData.append("isbn", data.isbn);
        formData.append("kategori_id", data.kategori_id);
        formData.append("deskripsi", data.deskripsi);
        formData.append("stok", String(data.stok));

        if (newCoverFile) {
            formData.append("cover", newCoverFile);
        }

        // ✅ Kirim formData sebagai argumen ke-2
        router.put(route("petugas.data-buku.update", buku.id), formData, {
            forceFormData: true,
            onSuccess: () => {
                // opsional: refresh atau notifikasi
            },
        });
    };
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Edit Buku
                </h2>
            }
        >
            <Head title="Edit Buku" />

            <div className="py-10 px-6 max-w-4xl mx-auto bg-gradient-to-br from-[#002A8C] to-[#001F66] rounded-2xl mt-6 shadow-2xl">
                {/* Progress Indicator */}
                <div className="mb-8">
                    <div className="flex items-center justify-between relative">
                        <div className="absolute top-1/2 left-0 w-full h-1 bg-blue-200 -z-10" />

                        <div
                            className={`w-10 h-10 flex items-center justify-center rounded-full font-bold text-sm transition
                        ${step === 1 ? "bg-white text-[#002A8C] shadow-lg" : "bg-blue-200 text-blue-600"}`}
                        >
                            1
                        </div>

                        <div
                            className={`w-10 h-10 flex items-center justify-center rounded-full font-bold text-sm transition
                        ${step === 2 ? "bg-white text-[#002A8C] shadow-lg" : "bg-blue-200 text-blue-600"}`}
                        >
                            2
                        </div>
                    </div>
                </div>

                <div className="rounded-2xl shadow-2xl p-8 bg-white transition-all duration-300">
                    <form onSubmit={submit}>
                        {/* ================= STEP 1 ================= */}
                        {step === 1 && (
                            <div className="space-y-6">
                                <h1 className="font-extrabold text-2xl text-[#4C0182]">
                                    Edit Data Buku
                                </h1>

                                <div className="flex flex-col md:flex-row gap-6">
                                    {/* Cover */}
                                    <div className="w-full md:w-1/2">
                                        <div
                                            onClick={() =>
                                                fileInputRef.current?.click()
                                            }
                                            className="border-2 border-dashed border-gray-300 min-h-[260px] flex items-center justify-center rounded-2xl p-6 text-center hover:border-[#002A8C] hover:bg-blue-50 transition-all duration-300 cursor-pointer"
                                        >
                                            {coverPreview ? (
                                                <img
                                                    src={coverPreview}
                                                    alt="Preview"
                                                    className="max-h-56 mx-auto rounded-xl shadow-md"
                                                />
                                            ) : (
                                                <div className="flex flex-col items-center space-y-2">
                                                    <FaImage className="text-gray-400 text-3xl" />
                                                    <p className="text-sm text-gray-600">
                                                        Klik untuk ganti gambar
                                                    </p>
                                                </div>
                                            )}
                                        </div>

                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            accept=".png,.jpg,.jpeg,.svg"
                                            onChange={handleCoverChange}
                                            className="hidden"
                                        />
                                    </div>

                                    {/* Form */}
                                    <div className="w-full md:w-1/2 space-y-4">
                                        <InputField
                                            label="Judul Buku *"
                                            value={data.judul}
                                            onChange={(v) =>
                                                setData("judul", v)
                                            }
                                            error={errors.judul}
                                        />

                                        <InputField
                                            label="Penulis *"
                                            value={data.penulis}
                                            onChange={(v) =>
                                                setData("penulis", v)
                                            }
                                            error={errors.penulis}
                                        />

                                        <InputField
                                            label="Penerbit *"
                                            value={data.penerbit}
                                            onChange={(v) =>
                                                setData("penerbit", v)
                                            }
                                            error={errors.penerbit}
                                        />

                                        <InputField
                                            label="Tahun Terbit *"
                                            type="number"
                                            value={data.tahun_terbit}
                                            onChange={(v) =>
                                                setData("tahun_terbit", v)
                                            }
                                            error={errors.tahun_terbit}
                                        />

                                        <InputField
                                            label="ISBN"
                                            value={data.isbn}
                                            onChange={(v) => setData("isbn", v)}
                                            error={errors.isbn}
                                        />

                                        <div className="flex justify-between mt-6">
                                            <button
                                                type="button"
                                                onClick={() => history.back()}
                                                className="px-6 py-2.5 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition"
                                            >
                                                Batal
                                            </button>

                                            <button
                                                type="button"
                                                onClick={nextStep}
                                                className="px-6 py-2.5 bg-[#002A8C] text-white rounded-xl hover:scale-105 hover:shadow-lg transition-all duration-200"
                                            >
                                                Next
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ================= STEP 2 ================= */}
                        {step === 2 && (
                            <div className="flex flex-col lg:flex-row gap-8">
                                {/* Info Panel */}
                                <div className="hidden md:block w-1/2 bg-gradient-to-br from-[#002A8C] to-[#001F66] text-white rounded-2xl p-8 shadow-xl">
                                    <h2 className="text-2xl font-bold mb-4">
                                        Perbarui Data Buku
                                    </h2>
                                    <p className="text-sm opacity-90">
                                        Pastikan data yang diperbarui sudah
                                        benar sebelum menyimpan perubahan.
                                    </p>
                                </div>

                                {/* Form */}
                                <div className="bg-white rounded-2xl p-8 w-full lg:w-2/3 space-y-6 shadow-xl">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">
                                            Kategori *
                                        </label>
                                        <select
                                            className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#002A8C]/30 focus:border-[#002A8C]"
                                            value={data.kategori_id}
                                            onChange={(e) =>
                                                setData(
                                                    "kategori_id",
                                                    e.target.value,
                                                )
                                            }
                                        >
                                            <option value="">
                                                Pilih Kategori
                                            </option>
                                            {categories.map((cat) => (
                                                <option
                                                    key={cat.id}
                                                    value={cat.id}
                                                >
                                                    {cat.nama_kategori}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <InputField
                                        label="Stok Buku *"
                                        type="number"
                                        value={data.stok}
                                        onChange={(v) =>
                                            setData("stok", Number(v))
                                        }
                                        error={errors.stok}
                                    />

                                    <div>
                                        <label className="block text-sm font-medium mb-2">
                                            Deskripsi
                                        </label>
                                        <textarea
                                            className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#002A8C]/30 focus:border-[#002A8C]"
                                            rows={4}
                                            value={data.deskripsi}
                                            onChange={(e) =>
                                                setData(
                                                    "deskripsi",
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </div>

                                    <div className="flex flex-col sm:flex-row justify-between gap-3 pt-4">
                                        <button
                                            type="button"
                                            onClick={prevStep}
                                            className="px-4 py-2 border rounded-lg flex items-center justify-center gap-2"
                                        >
                                            Kembali
                                        </button>

                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="px-6 py-2.5 bg-gradient-to-br from-[#002A8C] to-[#4C0182] hover:bg-gradient-to-br hover:from-[#4C0182] hover:to-[#002A8C] text-white rounded-xl flex items-center gap-2"
                                        >
                                            <FaSave />
                                            Perbarui
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

/* ================= Reusable Input ================= */

function InputField({
    label,
    value,
    onChange,
    error,
    type = "text",
}: {
    label: string;
    value: any;
    onChange: (v: string) => void;
    error?: string;
    type?: string;
}) {
    return (
        <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
                {label}
            </label>
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border transition-all duration-200 outline-none
                ${
                    error
                        ? "border-red-500 focus:ring-2 focus:ring-red-200"
                        : "border-gray-300 focus:ring-2 focus:ring-[#002A8C]/30 focus:border-[#002A8C]"
                }`}
            />
            {error && (
                <p className="text-sm text-red-600 font-medium">{error}</p>
            )}
        </div>
    );
}
