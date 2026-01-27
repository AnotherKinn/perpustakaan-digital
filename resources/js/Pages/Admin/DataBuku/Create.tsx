// resources/js/Pages/Petugas/DaftarBuku/Create.tsx
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router, useForm } from "@inertiajs/react";
import { FormEvent, useRef, useState } from "react";
import { FaBook, FaSave, FaTimes, FaImage } from "react-icons/fa";

type Category = {
    id: number;
    nama_kategori: string;
};

interface UseFormSubmitOptions {
    // other properties...
    data?: any; // or specify the type of the 'data' property
}

type Props = {
    categories: Category[];
};

export default function CreateBuku({ categories }: Props) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    // useForm dengan tipe FormData agar bisa kirim file
    const { data, setData, post, processing, errors } = useForm<{
        judul: string;
        penulis: string;
        penerbit: string;
        tahun_terbit: string;
        isbn: string;
        kategori_id: string;
        deskripsi: string;
        cover: File | null;
        stok: number;
    }>({
        judul: "",
        penulis: "",
        penerbit: "",
        tahun_terbit: "",
        isbn: "",
        kategori_id: "",
        deskripsi: "",
        cover: null,
        stok: 0,
    });

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // Validasi tipe file (opsional di frontend)
            const validTypes = [
                "image/png",
                "image/jpeg",
                "image/jpg",
                "image/svg+xml",
            ];
            if (!validTypes.includes(file.type)) {
                alert(
                    "Format file tidak didukung. Harap unggah PNG, JPG, JPEG, atau SVG."
                );
                if (fileInputRef.current) fileInputRef.current.value = "";
                return;
            }

            setData("cover", file);

            // Buat preview URL
            const reader = new FileReader();
            reader.onload = (ev) => {
                setPreviewUrl(ev.target?.result as string);
            };
            reader.readAsDataURL(file);
        } else {
            setData("cover", null);
            setPreviewUrl(null);
        }
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();

        // Gunakan FormData untuk mengirim file
        const formData = new FormData();
        Object.entries(data).forEach(([key, value]) => {
            if (value !== null) {
                formData.append(key, value as string | Blob);
            }
        });

        post(route("admin.data-buku.store"), {
            forceFormData: true,
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Tambah Buku Baru
                </h2>
            }
        >
            <Head title="Tambah Buku Baru" />

            <div className="py-6 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
                {/* Header */}
                <div className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 shadow-md flex items-center space-x-3">
                    <FaBook className="text-blue-600 text-2xl" />
                    <h1 className="text-2xl font-bold text-gray-800">
                        Tambah Buku Baru
                    </h1>
                </div>

                {/* Form */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                    <form onSubmit={submit}>
                        {/* === Cover Buku === */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Cover Buku (opsional)
                            </label>
                            <div
                                onClick={() => fileInputRef.current?.click()}
                                className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition cursor-pointer"
                            >
                                {previewUrl ? (
                                    <div className="flex justify-center">
                                        <img
                                            src={previewUrl}
                                            alt="Preview cover"
                                            className="max-h-40 rounded-md shadow-sm"
                                        />
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center space-y-2">
                                        <FaImage className="text-gray-400 text-2xl" />
                                        <p className="text-gray-600 text-sm">
                                            Klik untuk unggah gambar (PNG, JPG,
                                            JPEG, SVG)
                                        </p>
                                    </div>
                                )}
                            </div>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept=".png,.jpg,.jpeg,.svg"
                                onChange={handleFileChange}
                                className="hidden"
                            />
                            {errors.cover && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.cover}
                                </p>
                            )}
                            <p className="mt-2 text-xs text-gray-500">
                                Ukuran maksimal: 2MB | Format: PNG, JPG, JPEG,
                                SVG
                            </p>
                        </div>

                        {/* === Field Lainnya === */}
                        <div className="grid grid-cols-1 gap-6">
                            {/* Judul */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Judul Buku *
                                </label>
                                <input
                                    type="text"
                                    placeholder="Contoh: Clean Code"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    value={data.judul}
                                    onChange={(e) =>
                                        setData("judul", e.target.value)
                                    }
                                />
                                {errors.judul && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.judul}
                                    </p>
                                )}
                            </div>

                            {/* Penulis */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Penulis *
                                </label>
                                <input
                                    type="text"
                                    placeholder="Contoh: Robert C. Martin"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    value={data.penulis}
                                    onChange={(e) =>
                                        setData("penulis", e.target.value)
                                    }
                                />
                                {errors.penulis && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.penulis}
                                    </p>
                                )}
                            </div>

                            {/* Penerbit */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Penerbit *
                                </label>
                                <input
                                    type="text"
                                    placeholder="Contoh: Gramedia"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    value={data.penerbit}
                                    onChange={(e) =>
                                        setData("penerbit", e.target.value)
                                    }
                                />
                                {errors.penerbit && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.penerbit}
                                    </p>
                                )}
                            </div>

                            {/* Tahun & ISBN */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Tahun Terbit *
                                    </label>
                                    <input
                                        type="number"
                                        placeholder="2025"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        value={data.tahun_terbit}
                                        onChange={(e) =>
                                            setData(
                                                "tahun_terbit",
                                                e.target.value
                                            )
                                        }
                                    />
                                    {errors.tahun_terbit && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.tahun_terbit}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        ISBN
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="978-123-456-789-0"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        value={data.isbn}
                                        onChange={(e) =>
                                            setData("isbn", e.target.value)
                                        }
                                    />
                                    {errors.isbn && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.isbn}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Kategori */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Kategori *
                                </label>
                                <select
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    value={data.kategori_id}
                                    onChange={(e) =>
                                        setData("kategori_id", e.target.value)
                                    }
                                >
                                    <option value="">Pilih Kategori</option>
                                    {categories.length > 0 ? (
                                        categories.map((cat) => (
                                            <option key={cat.id} value={cat.id}>
                                                {cat.nama_kategori}
                                            </option>
                                        ))
                                    ) : (
                                        <option value="">
                                            Tidak ada kategori tersedia
                                        </option>
                                    )}
                                </select>
                                {errors.kategori_id && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.kategori_id}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Stok Buku *
                                </label>
                                <input
                                    type="number"
                                    placeholder="0"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    value={data.stok || ""}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        setData(
                                            "stok",
                                            value === "" ? 0 : Number(value)
                                        );
                                    }}
                                />
                                {errors.stok && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.stok}
                                    </p>
                                )}
                            </div>

                            {/* Deskripsi */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Deskripsi
                                </label>
                                <textarea
                                    placeholder="Ringkasan singkat isi buku..."
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    rows={4}
                                    value={data.deskripsi}
                                    onChange={(e) =>
                                        setData("deskripsi", e.target.value)
                                    }
                                />
                                {errors.deskripsi && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.deskripsi}
                                    </p>
                                )}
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
                                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center space-x-1 disabled:opacity-75"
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
